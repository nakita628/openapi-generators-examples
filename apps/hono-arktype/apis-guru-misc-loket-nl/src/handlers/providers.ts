import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providersHandler = new Hono()
  .get(
    '/providers',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/applicationsets/:applicationSetId',
    sValidator('param', type({ applicationSetId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/applicationsets/:applicationSetId',
    sValidator('param', type({ applicationSetId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/authorizationsets/:authorizationsetid',
    sValidator('param', type({ authorizationsetid: 'string' })),
    sValidator('query', type({ authorizationSetId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/emailidentities/:emailIdentityId',
    sValidator('param', type({ emailIdentityId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/emailidentities/:emailIdentityId/sendtestemail',
    sValidator('param', type({ emailIdentityId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/announcements',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'markAsRead'").describe('The action to perform on the announcement'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier of an object (GUID/UUID)'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', type({ benefitInKindTypeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', type({ benefitInKindTypeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', type({ benefitInKindTypeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/import/:payrollAdministrationId',
    sValidator('param', type({ payrollAdministrationId: 'string' })),
    sValidator('query', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator('form', type('File')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/metadata/payrollAdministration/:payrollAdministrationId/payScale/:payscaleKey/paygrade/:paygradeKey',
    sValidator(
      'param',
      type({
        payrollAdministrationId: 'string.uuid',
        payscaleKey: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paygradeKey: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/assessment/initiate',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/convertToEmployee',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
        'x-validateonly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/audittrail',
    sValidator('param', type({ documentId: 'string', conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/initiate',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/report',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument/preview',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    sValidator('param', type({ conceptEmployeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/selfservice',
    sValidator('param', type({ conceptEmployeeId: 'string' })),
    sValidator(
      'query',
      type({
        employeeId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', type({ contractCodeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', type({ contractCodeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', type({ contractCodeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', type({ customFieldId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', type({ customFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', type({ customFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', type({ customHolidayId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', type({ customHolidayId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', type({ customHolidayId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/departments/:departmentId',
    sValidator('param', type({ departmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/departments/:departmentId',
    sValidator('param', type({ departmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', type({ educationFurtherIndicationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', type({ educationFurtherIndicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', type({ educationFurtherIndicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', type({ educationTypeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', type({ educationTypeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', type({ educationTypeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/emailidentities/:emailIdentityId',
    sValidator('param', type({ emailIdentityId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/emailidentities/:emailIdentityId/sendtestemail',
    sValidator('param', type({ emailIdentityId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', type({ absencecontactHistoryId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', type({ absencecontactHistoryId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', type({ absencecontactHistoryId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', type({ absenceProgressId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', type({ absenceProgressId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', type({ absenceProgressId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/closeabsence',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/reopenabsence',
    sValidator('param', type({ absenceId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/children/:childId',
    sValidator('param', type({ childId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/children/:childId',
    sValidator('param', type({ childId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/children/:childId',
    sValidator('param', type({ childId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', type({ contactId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', type({ contactId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', type({ contactId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', type({ employeeCustomFieldId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', type({ employeeCustomFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', type({ employeeCustomFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', type({ employeeEducationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', type({ employeeEducationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', type({ employeeEducationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/WageProposals',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', type({ abpFundId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', type({ abpFundId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', type({ abpFundId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', type({ attachmentOfEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', type({ attachmentOfEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', type({ attachmentOfEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', type({ baseforcalculationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', type({ baseforcalculationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', type({ baseforcalculationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', type({ baseforemploymentfundcalculationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', type({ baseforemploymentfundcalculationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', type({ baseforemploymentfundcalculationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', type({ benefitsanddeductionsId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', type({ benefitsanddeductionsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', type({ benefitsanddeductionsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', type({ benefitInKindId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', type({ benefitInKindId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', type({ benefitInKindId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', type({ companyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', type({ companyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', type({ companyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', type({ costperhourId: 'string' })),
    sValidator('query', type({ costPerHourId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', type({ costperhourId: 'string' })),
    sValidator('query', type({ costPerHourId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', type({ costperhourId: 'string' })),
    sValidator('query', type({ costPerHourId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', type({ employmentCustomFieldId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', type({ employmentCustomFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', type({ employmentCustomFieldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', type({ customNotificationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', type({ customNotificationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', type({ customNotificationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/process',
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/review',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId',
    sValidator('param', type({ declarationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/attachment',
    sValidator('param', type({ declarationId: 'string.uuid' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/audittrail',
    sValidator('param', type({ declarationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', type({ deviatingAwfContributionId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', type({ deviatingAwfContributionId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', type({ deviatingAwfContributionId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', type({ deviatingHourlyWageId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', type({ deviatingHourlyWageId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', type({ deviatingHourlyWageId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', type({ employmentFundId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', type({ employmentFundId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', type({ employmentFundId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', type({ fiscalCompanyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', type({ fiscalCompanyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', type({ fiscalCompanyCarId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', type({ fiscalPropertiesId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', type({ fiscalPropertiesId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', type({ fiscalPropertiesId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', type({ healthcareInsuranceActConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', type({ healthcareInsuranceActConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', type({ healthcareInsuranceActConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', type({ journalAllocationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', type({ journalAllocationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', type({ journalAllocationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', type({ leaveId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', type({ leaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', type({ leaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId/metadata',
    sValidator('param', type({ leaveId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/leaverequests',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    sValidator('param', type({ leaveRequestId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    sValidator('param', type({ leaveRequestId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', type({ organizationalEntityId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', type({ organizationalEntityId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', type({ organizationalEntityId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', type({ otherPayrollVariablesId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', type({ otherPayrollVariablesId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', type({ otherPayrollVariablesId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', type({ paymentInformationNonSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', type({ paymentInformationNonSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', type({ paymentInformationNonSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', type({ paymentInformationSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', type({ paymentInformationSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', type({ paymentInformationSepaId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', type({ payrollperioddataId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', type({ payrollperioddataId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', type({ payrollperioddataId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', type({ pensionBenefitId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', type({ pensionBenefitId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', type({ pensionBenefitId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', type({ protectedEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', type({ protectedEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', type({ protectedEarningsId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', type({ socialSecurityBenefitId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', type({ socialSecurityBenefitId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', type({ socialSecurityBenefitId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', type({ socialSecurityConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', type({ socialSecurityConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', type({ socialSecurityConfigurationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', type({ wachtegeldenId: 'string' })),
    sValidator('query', type({ wachtgeldId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', type({ wachtegeldenId: 'string' })),
    sValidator('query', type({ wachtgeldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', type({ wachtegeldenId: 'string' })),
    sValidator('query', type({ wachtgeldId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', type({ wageId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', type({ wageId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', type({ wageId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', type({ workinghoursId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', type({ workinghoursId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', type({ workinghoursId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/companycars',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/companycars',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/correctstartdate',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'includeEstimation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customfields',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customfields',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/declarations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/audittrail',
    sValidator('param', type({ documentId: 'string', employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/initiate',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/report',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument/preview',
    sValidator('param', type({ employmentId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/employeeprofile',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/leave',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/defaults',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/metadata',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/overview/:year',
    sValidator(
      'param',
      type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/proposedleavehours',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'startDate?': type('string').and(/date/),
        'endDate?': type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavebalances',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'link' | 'unlink'").describe('The action to perform.'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier (GUID/UUID) of the leave policy'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leaverequests',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/notes',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/notes',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollSimulatorData',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperiodresults/year/:year',
    sValidator(
      'param',
      type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/summary/:payrollPeriodId',
    sValidator('param', type({ employmentId: 'string.uuid', payrollPeriodId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:payrollrunId',
    sValidator('param', type({ employmentId: 'string.uuid', payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:year',
    sValidator(
      'param',
      type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/reinstate',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/terminate',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate/defaults',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection/basedOnDefaultClaConfiguration',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wages',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wages',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wagesheet/:year',
    sValidator(
      'param',
      type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements',
    sValidator('param', type({ employmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements/:year',
    sValidator(
      'param',
      type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', type({ partnerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', type({ partnerId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', type({ partnerId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/selfservice',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/absences',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences/overview',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({ startDate: type('string').and(/date/), endDate: type('string').and(/date/) }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/benifyurl',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changeaddressrequest',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changecontactinformationrequest',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/children',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/children',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/contacts',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/contacts',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/customfields',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/customfields',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/educations',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/educations',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/employments',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/employments',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/notes',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/notes',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/occupationaldisabilities',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/partners',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/partners',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo/:version',
    sValidator('param', type({ employeeId: 'string.uuid', version: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/:employeeId/revokeEmployeeSelfServiceAccess',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/selfservice',
    sValidator('param', type({ employeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/functions/:functionId',
    sValidator('param', type({ functionId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/functions/:functionId',
    sValidator('param', type({ functionId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/lastmodifiedversionnumbers',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', type({ ageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', type({ ageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', type({ ageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', type({ wageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', type({ wageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', type({ wageBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', type({ yearsOfServiceBasedLeaveId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', type({ yearsOfServiceBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', type({ yearsOfServiceBasedLeaveId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'link' | 'unlink'").describe('The action to perform.'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier (GUID/UUID) of the employment'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/minimized',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/notifications',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'markAsRead'").describe('The action to perform on the notification'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier of an object (GUID/UUID)'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrollAdministrations/:payrollAdministrationId/mdvNotifications',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    sValidator('param', type({ apgPensionDeclarationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    sValidator('param', type({ apgPensionDeclarationId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the apg pensiondeclaration',
        ),
        id: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/message',
    sValidator('param', type({ apgPensionDeclarationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/overview',
    sValidator('param', type({ apgPensionDeclarationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/download',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/errors',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/exportAuditTrail',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/results',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverview',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportJournalNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportVoucherNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportDescription?': 'string',
        reportYear: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportPeriodNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverviewperemployment',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportJournalNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportVoucherNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportDescription?': 'string',
        reportYear: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportPeriodNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/send',
    sValidator('param', type({ journalrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrollruns',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'confirm' | 'cancel'").describe('The action to perform on the payroll run'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier (GUID/UUID) of the payroll run.'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', type({ noteId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/sepafiles/:sepafileId',
    sValidator('param', type({ sepafileId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'paymentType?': "'Other' | 'Salary'",
        'batchBooking?': "'BtchBookgExclude' | 'BtchBookgTrue' | 'BtchBookgFalse'",
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/BalanceSheet',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/defaultset',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/errorsandwarnings',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/journalentriesperdistributionunitoverviews',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/paymentoverviews',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payrollcontrolregister',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payslips',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/results',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/runoverviews',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/sepafiles',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/totalsepafile',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'paymentType?': "'Other' | 'Salary'",
        'batchBooking?': "'BtchBookgExclude' | 'BtchBookgTrue' | 'BtchBookgFalse'",
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/undo',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/wagesheets',
    sValidator('param', type({ payrollrunId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          action: type("'confirm' | 'cancel'").describe(
            'The action to perform on the payroll tax return',
          ),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier of an object (GUID/UUID)'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:messageReference',
    sValidator('param', type({ messageReference: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the payroll tax return',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:messageReference/sendresponsemessagebymessagereference',
    sValidator('param', type({ messageReference: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'responseMessageFile?': type('string').describe(
          'base64 encoded xml file of the response message',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/ideal',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/idealPaymentStatus',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/message',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/overview',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/sendresponsemessage',
    sValidator('param', type({ payrolltaxreturnId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'responseMessageFile?': type('string').describe(
          'base64 encoded xml file of the response message',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    sValidator('param', type({ upaPensionDeclarationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    sValidator('param', type({ upaPensionDeclarationId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the upa pensiondeclaration',
        ),
        id: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId/message',
    sValidator('param', type({ upaPensionDeclarationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulatedbasicjournalresultsreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportType: "'nonAggregated' | 'aggregatedPerGeneralLedgerAccount'",
        groupingType: "'perPeriod' | 'perDistributionUnit' | 'perPeriodPerDistributionUnit'",
        startPeriod: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        endPeriod: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulationsandbalancesreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportType:
          "'baseForCalculationBalancesAtStartOfYear' | 'leaveBalancesAtStartOfYear' | 'leaveAccrualWithinYear'",
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeEmploymentsThatEndedBeforeStartOfTheYear?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualpayrolltaxreturnreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualwagesheetreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'reportYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startPeriod?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'endPeriod?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations/initiate',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/attachmentsofearningsreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/auditTrail/PayrollPeriodData',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        startDate: type('string').and(/date/),
        endDate: type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/availablepayrollcomponentsets',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/deviatingpremiumswab',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/employmentPayrollDataAuditTrail',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({ startDate: type('string').and(/date/), endDate: type('string').and(/date/) }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns/initiate',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriodDataAuditTrail',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({ startDate: type('string').and(/date/), endDate: type('string').and(/date/) }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriods/:payrollPeriodId/payrollperioddata',
    sValidator(
      'param',
      type({
        payrollAdministrationId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        payslipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'payrollComponentSet?': 'string.uuid',
        'payrollComponentCategory?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolladministrationsettingsreport',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollcomponents/year/:year',
    sValidator(
      'param',
      type({
        payrollAdministrationId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/compare',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/initialise',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/minimized',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/:payrollPeriodId/payrollresults',
    sValidator(
      'param',
      type({
        payrollAdministrationId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'payrollComponents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'payrollComponentSet?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollprocessoverview',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        payrollPeriodIdStart: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'payrollPeriodIdEnd?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/initiate',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/:periodId/initiationvalues',
    sValidator('param', type({ payrollAdministrationId: 'string', periodId: 'string' })),
    sValidator(
      'query',
      type({
        payrollrunId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/initiate',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/:payrolltaxreturnId/sepafile',
    sValidator(
      'param',
      type({ payrollAdministrationId: 'string.uuid', payrolltaxreturnId: 'string.uuid' }),
    ),
    sValidator(
      'query',
      type({
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/periodreadyforpayroll',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations/initiate',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements',
    sValidator('param', type({ payrollAdministrationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements/:year',
    sValidator(
      'param',
      type({
        payrollAdministrationId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeEmployeeSelfService?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/users/downloadrequests',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    sValidator('param', type({ downloadRequestId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    sValidator('param', type({ downloadRequestId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId/file',
    sValidator('param', type({ downloadRequestId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    sValidator('param', type({ employerUserId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    sValidator('param', type({ employerUserId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/employers',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId/integrations/:applicationId',
    sValidator('param', type({ userId: 'string.uuid', applicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId/integrations/:applicationId',
    sValidator('param', type({ userId: 'string.uuid', applicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations/:applicationId/logo',
    sValidator('param', type({ applicationId: 'string.uuid', userId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/notificationsettings',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId/notificationsettings',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflows/:workflowId',
    sValidator('param', type({ workflowId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflows/:workflowId',
    sValidator('param', type({ workflowId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/workflows/:workflowId/transition',
    sValidator('param', type({ workflowId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', type({ workflowTriggerMappingId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', type({ workflowTriggerMappingId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', type({ workflowTriggerMappingId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualorganizationalentities',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualwages',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualworkinghours',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/administrations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/announcements',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications/:applicationId/users',
    sValidator('param', type({ employerId: 'string.uuid', applicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assessments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assignedworkflows',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/auditTrail/EmployeeData',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        startDate: type('string').and(/date/),
        endDate: type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/authorizations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/benefitinkindtypes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/benefitinkindtypes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/billableitems',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/conceptemployees',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees/selfservice',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/contractcodes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/contractcodes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customfields',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customfields',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customholidays',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customholidays',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboard',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboardLicenses',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/dashboardLicenses',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/datanewbusinesstoken',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/departments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/departments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/authorizations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/authorizations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          'canWrite?': type({
            'departmentManager?': 'boolean',
            'employee?': 'boolean',
            'employer?': 'boolean',
            'provider?': 'boolean',
          }).describe('This object describes the authorization per category for each role.\n'),
          'category?': type('string').describe('The category\n'),
          'isAuthorizaionEditRestricted?': type('boolean').describe(
            'Indicates whether the authorizations of the category can be edited or not.\n',
          ),
          'isTemplate?': type('boolean').describe(
            'Indicates whether the category is a template.\n',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/completedossier',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents/completedossier/initiate',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId/audittrail',
    sValidator('param', type({ documentId: 'string', employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator('header', type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates/:documentId/generatedocuments',
    sValidator('param', type({ employerId: 'string.uuid', documentId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationfurtherindications',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationfurtherindications',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationtypes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationtypes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailidentities',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities/verify',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', type({ employerId: 'string.uuid', emailTemplateId: 'string' })),
    sValidator(
      'query',
      type({
        emailtemplateId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', type({ employerId: 'string', emailTemplateId: 'string' })),
    sValidator('query', type({ emailtemplateId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', type({ employerId: 'string', emailTemplateId: 'string' })),
    sValidator('query', type({ emailtemplateId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'x-reportinput?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/actualpartners',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/children',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/contacts',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/WageProposals',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/actualbenefitsanddeductions',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/benefitsanddeductions',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/absences',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/availablehours',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leave',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leaverequests',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/comprehensive',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations/withattachment',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/lastmodifiedversionnumbers',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/leaverequests',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/minimized',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/wages',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/selfservice',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/employees/selfservice',
    sValidator('param', type({ employerId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employmenttemplates',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/externaltenants',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/functions',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/functions',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leave',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leave/proposedleavehours',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'startDate?': type('string').and(/date/),
        'endDate?': type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'leaveType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances/grouped',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'leaveType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupBy: "'Department' | 'Function'",
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    sValidator('param', type({ leaveTypeId: 'string.uuid', employerId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    sValidator('param', type({ leaveTypeId: 'string.uuid', employerId: 'string' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/logo',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/logo',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo/:version',
    sValidator('param', type({ employerId: 'string.uuid', version: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/modules',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    sValidator('param', type({ nationalHolidayId: 'string.uuid', employerId: 'string' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    sValidator('param', type({ nationalHolidayId: 'string.uuid', employerId: 'string' })),
    sValidator(
      'header',
      type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/notes',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notifications',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/payrolladministrations',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/proforma',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/proforma/initialize',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo/:version',
    sValidator('param', type({ employerId: 'string.uuid', version: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/useraccessibledepartments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/departments',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/invite',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/link',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/:userId/authorizations',
    sValidator('param', type({ employerId: 'string.uuid', userId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/authorizations',
    sValidator('param', type({ employerId: 'string.uuid', userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/departments',
    sValidator('param', type({ employerId: 'string.uuid', userId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    sValidator(
      'json',
      type(
        type({
          'action?': type("'link' | 'unlink'").describe('The action to perform.'),
          'departmentId?': type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier (GUID/UUID) of the department'),
          'hasAccessToSubDepartments?': type('boolean').describe(
            'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflows',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflowtriggermappings',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/workflowtriggermappings',
    sValidator('param', type({ employerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', type({ leavePolicyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/notificationsets/:notificationSetId',
    sValidator('param', type({ notificationSetId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/users/:providerUserId/configuredexternaltenant',
    sValidator('param', type({ providerUserId: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'filter?': 'string', 'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/) }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/users/:providerUserId/configuredexternaltenant',
    sValidator('param', type({ providerUserId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/applicationsets',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/applicationsets',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizations',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizationsets',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/billableitems',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailidentities',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities/verify',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates/:emailTemplateId',
    sValidator('param', type({ providerId: 'string.uuid', emailTemplateId: 'string' })),
    sValidator(
      'query',
      type({
        emailtemplateId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/employers',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/externaltenants',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/leavePolicies',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo/:version',
    sValidator('param', type({ providerId: 'string.uuid', version: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/notificationsets',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/payrollprocessstatus',
    sValidator('param', type({ providerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
