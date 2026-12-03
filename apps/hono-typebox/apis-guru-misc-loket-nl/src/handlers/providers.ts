import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const providersHandler = new Hono()
  .get(
    '/providers',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/applicationsets/:applicationSetId',
    tbValidator('param', Type.Object({ applicationSetId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/applicationsets/:applicationSetId',
    tbValidator('param', Type.Object({ applicationSetId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/authorizationsets/:authorizationsetid',
    tbValidator('param', Type.Object({ authorizationsetid: Type.String() })),
    tbValidator('query', Type.Object({ authorizationSetId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/emailidentities/:emailIdentityId',
    tbValidator('param', Type.Object({ emailIdentityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/emailidentities/:emailIdentityId/sendtestemail',
    tbValidator('param', Type.Object({ emailIdentityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/announcements',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Literal('markAsRead', {
            description: 'The action to perform on the announcement',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator('param', Type.Object({ benefitInKindTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    tbValidator('param', Type.Object({ benefitInKindTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    tbValidator('param', Type.Object({ benefitInKindTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/import/:payrollAdministrationId',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String() })),
    tbValidator('query', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator('form', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/metadata/payrollAdministration/:payrollAdministrationId/payScale/:payscaleKey/paygrade/:paygradeKey',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        payscaleKey: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paygradeKey: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String({ format: 'date' })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/assessment/initiate',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/convertToEmployee',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
        'x-validateonly': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/audittrail',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String(),
        conceptEmployeeId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/initiate',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/report',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument/preview',
    tbValidator(
      'param',
      Type.Object({
        conceptEmployeeId: Type.String({ format: 'uuid' }),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/selfservice',
    tbValidator('param', Type.Object({ conceptEmployeeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        employeeId: Type.String({ format: 'uuid' }),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/contractcodes/:contractCodeId',
    tbValidator('param', Type.Object({ contractCodeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/contractcodes/:contractCodeId',
    tbValidator('param', Type.Object({ contractCodeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/contractcodes/:contractCodeId',
    tbValidator('param', Type.Object({ contractCodeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customfields/:customFieldId',
    tbValidator('param', Type.Object({ customFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customfields/:customFieldId',
    tbValidator('param', Type.Object({ customFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customfields/:customFieldId',
    tbValidator('param', Type.Object({ customFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customholidays/:customHolidayId',
    tbValidator('param', Type.Object({ customHolidayId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customholidays/:customHolidayId',
    tbValidator('param', Type.Object({ customHolidayId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customholidays/:customHolidayId',
    tbValidator('param', Type.Object({ customHolidayId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/departments/:departmentId',
    tbValidator('param', Type.Object({ departmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/departments/:departmentId',
    tbValidator('param', Type.Object({ departmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    tbValidator(
      'param',
      Type.Object({ educationFurtherIndicationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    tbValidator(
      'param',
      Type.Object({ educationFurtherIndicationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    tbValidator(
      'param',
      Type.Object({ educationFurtherIndicationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationtypes/:educationTypeId',
    tbValidator('param', Type.Object({ educationTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationtypes/:educationTypeId',
    tbValidator('param', Type.Object({ educationTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationtypes/:educationTypeId',
    tbValidator('param', Type.Object({ educationTypeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/emailidentities/:emailIdentityId',
    tbValidator('param', Type.Object({ emailIdentityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/emailidentities/:emailIdentityId/sendtestemail',
    tbValidator('param', Type.Object({ emailIdentityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    tbValidator('param', Type.Object({ absencecontactHistoryId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    tbValidator('param', Type.Object({ absencecontactHistoryId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    tbValidator('param', Type.Object({ absencecontactHistoryId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    tbValidator('param', Type.Object({ absenceProgressId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    tbValidator('param', Type.Object({ absenceProgressId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    tbValidator('param', Type.Object({ absenceProgressId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/:absenceId',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/:absenceId',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/closeabsence',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/reopenabsence',
    tbValidator('param', Type.Object({ absenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/children/:childId',
    tbValidator('param', Type.Object({ childId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/children/:childId',
    tbValidator('param', Type.Object({ childId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/children/:childId',
    tbValidator('param', Type.Object({ childId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/contacts/:contactId',
    tbValidator('param', Type.Object({ contactId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/contacts/:contactId',
    tbValidator('param', Type.Object({ contactId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/contacts/:contactId',
    tbValidator('param', Type.Object({ contactId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    tbValidator('param', Type.Object({ employeeCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    tbValidator('param', Type.Object({ employeeCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    tbValidator('param', Type.Object({ employeeCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/educations/:employeeEducationId',
    tbValidator('param', Type.Object({ employeeEducationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/educations/:employeeEducationId',
    tbValidator('param', Type.Object({ employeeEducationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/educations/:employeeEducationId',
    tbValidator('param', Type.Object({ employeeEducationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/WageProposals',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    tbValidator('param', Type.Object({ abpFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    tbValidator('param', Type.Object({ abpFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    tbValidator('param', Type.Object({ abpFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    tbValidator('param', Type.Object({ attachmentOfEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    tbValidator('param', Type.Object({ attachmentOfEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    tbValidator('param', Type.Object({ attachmentOfEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    tbValidator('param', Type.Object({ baseforcalculationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    tbValidator('param', Type.Object({ baseforcalculationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    tbValidator('param', Type.Object({ baseforcalculationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    tbValidator(
      'param',
      Type.Object({ baseforemploymentfundcalculationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    tbValidator(
      'param',
      Type.Object({ baseforemploymentfundcalculationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    tbValidator(
      'param',
      Type.Object({ baseforemploymentfundcalculationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    tbValidator('param', Type.Object({ benefitsanddeductionsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    tbValidator('param', Type.Object({ benefitsanddeductionsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    tbValidator('param', Type.Object({ benefitsanddeductionsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    tbValidator('param', Type.Object({ benefitInKindId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    tbValidator('param', Type.Object({ benefitInKindId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    tbValidator('param', Type.Object({ benefitInKindId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    tbValidator('param', Type.Object({ companyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    tbValidator('param', Type.Object({ companyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    tbValidator('param', Type.Object({ companyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    tbValidator('param', Type.Object({ costperhourId: Type.String() })),
    tbValidator('query', Type.Object({ costPerHourId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    tbValidator('param', Type.Object({ costperhourId: Type.String() })),
    tbValidator('query', Type.Object({ costPerHourId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    tbValidator('param', Type.Object({ costperhourId: Type.String() })),
    tbValidator('query', Type.Object({ costPerHourId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    tbValidator('param', Type.Object({ employmentCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    tbValidator('param', Type.Object({ employmentCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    tbValidator('param', Type.Object({ employmentCustomFieldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    tbValidator('param', Type.Object({ customNotificationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    tbValidator('param', Type.Object({ customNotificationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    tbValidator('param', Type.Object({ customNotificationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/process',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/review',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId',
    tbValidator('param', Type.Object({ declarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/attachment',
    tbValidator('param', Type.Object({ declarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/audittrail',
    tbValidator('param', Type.Object({ declarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    tbValidator(
      'param',
      Type.Object({ deviatingAwfContributionId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    tbValidator(
      'param',
      Type.Object({ deviatingAwfContributionId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    tbValidator(
      'param',
      Type.Object({ deviatingAwfContributionId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    tbValidator('param', Type.Object({ deviatingHourlyWageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    tbValidator('param', Type.Object({ deviatingHourlyWageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    tbValidator('param', Type.Object({ deviatingHourlyWageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    tbValidator('param', Type.Object({ employmentFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    tbValidator('param', Type.Object({ employmentFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    tbValidator('param', Type.Object({ employmentFundId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    tbValidator('param', Type.Object({ fiscalCompanyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    tbValidator('param', Type.Object({ fiscalCompanyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    tbValidator('param', Type.Object({ fiscalCompanyCarId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    tbValidator('param', Type.Object({ fiscalPropertiesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    tbValidator('param', Type.Object({ fiscalPropertiesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    tbValidator('param', Type.Object({ fiscalPropertiesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    tbValidator(
      'param',
      Type.Object({ healthcareInsuranceActConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    tbValidator(
      'param',
      Type.Object({ healthcareInsuranceActConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    tbValidator(
      'param',
      Type.Object({ healthcareInsuranceActConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    tbValidator('param', Type.Object({ journalAllocationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    tbValidator('param', Type.Object({ journalAllocationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    tbValidator('param', Type.Object({ journalAllocationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId',
    tbValidator('param', Type.Object({ leaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leave/:leaveId',
    tbValidator('param', Type.Object({ leaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/leave/:leaveId',
    tbValidator('param', Type.Object({ leaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId/metadata',
    tbValidator('param', Type.Object({ leaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/leaverequests',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    tbValidator('param', Type.Object({ leaveRequestId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    tbValidator('param', Type.Object({ leaveRequestId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    tbValidator('param', Type.Object({ organizationalEntityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    tbValidator('param', Type.Object({ organizationalEntityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    tbValidator('param', Type.Object({ organizationalEntityId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    tbValidator('param', Type.Object({ otherPayrollVariablesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    tbValidator('param', Type.Object({ otherPayrollVariablesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    tbValidator('param', Type.Object({ otherPayrollVariablesId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationNonSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationNonSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationNonSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaSeparatePaymentId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaSeparatePaymentId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    tbValidator(
      'param',
      Type.Object({ paymentInformationSepaSeparatePaymentId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    tbValidator('param', Type.Object({ payrollperioddataId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    tbValidator('param', Type.Object({ payrollperioddataId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    tbValidator('param', Type.Object({ payrollperioddataId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    tbValidator('param', Type.Object({ pensionBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    tbValidator('param', Type.Object({ pensionBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    tbValidator('param', Type.Object({ pensionBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    tbValidator('param', Type.Object({ protectedEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    tbValidator('param', Type.Object({ protectedEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    tbValidator('param', Type.Object({ protectedEarningsId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    tbValidator('param', Type.Object({ socialSecurityBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    tbValidator('param', Type.Object({ socialSecurityBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    tbValidator('param', Type.Object({ socialSecurityBenefitId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    tbValidator(
      'param',
      Type.Object({ socialSecurityConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    tbValidator(
      'param',
      Type.Object({ socialSecurityConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    tbValidator(
      'param',
      Type.Object({ socialSecurityConfigurationId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    tbValidator('param', Type.Object({ wachtegeldenId: Type.String() })),
    tbValidator('query', Type.Object({ wachtgeldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    tbValidator('param', Type.Object({ wachtegeldenId: Type.String() })),
    tbValidator('query', Type.Object({ wachtgeldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    tbValidator('param', Type.Object({ wachtegeldenId: Type.String() })),
    tbValidator('query', Type.Object({ wachtgeldId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wages/:wageId',
    tbValidator('param', Type.Object({ wageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wages/:wageId',
    tbValidator('param', Type.Object({ wageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wages/:wageId',
    tbValidator('param', Type.Object({ wageId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    tbValidator('param', Type.Object({ workinghoursId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    tbValidator('param', Type.Object({ workinghoursId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    tbValidator('param', Type.Object({ workinghoursId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/companycars',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/companycars',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/correctstartdate',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        includeEstimation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customfields',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customfields',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/declarations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/audittrail',
    tbValidator(
      'param',
      Type.Object({ documentId: Type.String(), employmentId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/initiate',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/report',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument/preview',
    tbValidator(
      'param',
      Type.Object({ employmentId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/employeeprofile',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/leave',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/defaults',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/metadata',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/overview/:year',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/proposedleavehours',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ pattern: 'date', examples: ['2022-08-01'] })),
        endDate: Type.Optional(Type.String({ pattern: 'date', examples: ['2022-08-07'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavebalances',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Union([Type.Literal('link'), Type.Literal('unlink')], {
            description: 'The action to perform.',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/notes',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/notes',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollSimulatorData',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperiodresults/year/:year',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/summary/:payrollPeriodId',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        payrollPeriodId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:payrollrunId',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        payrollrunId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:year',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/reinstate',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/terminate',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate/defaults',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection/basedOnDefaultClaConfiguration',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wages',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wages',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wagesheet/:year',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements',
    tbValidator('param', Type.Object({ employmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements/:year',
    tbValidator(
      'param',
      Type.Object({
        employmentId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/partners/:partnerId',
    tbValidator('param', Type.Object({ partnerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/partners/:partnerId',
    tbValidator('param', Type.Object({ partnerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/partners/:partnerId',
    tbValidator('param', Type.Object({ partnerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/selfservice',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/absences',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences/overview',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ pattern: 'date', examples: ['2020-08-01'] }),
        endDate: Type.String({ pattern: 'date', examples: ['2020-08-31'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/benifyurl',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changeaddressrequest',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changecontactinformationrequest',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/children',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/children',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/contacts',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/contacts',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/customfields',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/customfields',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/educations',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/educations',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/employments',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/employments',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/notes',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/notes',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/occupationaldisabilities',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/partners',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/partners',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/photo',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/:employeeId/photo',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo/:version',
    tbValidator(
      'param',
      Type.Object({
        employeeId: Type.String({ format: 'uuid' }),
        version: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/:employeeId/revokeEmployeeSelfServiceAccess',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/selfservice',
    tbValidator('param', Type.Object({ employeeId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/functions/:functionId',
    tbValidator('param', Type.Object({ functionId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/functions/:functionId',
    tbValidator('param', Type.Object({ functionId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/lastmodifiedversionnumbers',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    tbValidator('param', Type.Object({ ageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    tbValidator('param', Type.Object({ ageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    tbValidator('param', Type.Object({ ageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    tbValidator('param', Type.Object({ wageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    tbValidator('param', Type.Object({ wageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    tbValidator('param', Type.Object({ wageBasedLeaveId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    tbValidator(
      'param',
      Type.Object({ yearsOfServiceBasedLeaveId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    tbValidator(
      'param',
      Type.Object({ yearsOfServiceBasedLeaveId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    tbValidator(
      'param',
      Type.Object({ yearsOfServiceBasedLeaveId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/:leavePolicyId',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/:leavePolicyId',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Union([Type.Literal('link'), Type.Literal('unlink')], {
            description: 'The action to perform.',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/notifications',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Literal('markAsRead', {
            description: 'The action to perform on the notification',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    tbValidator('param', Type.Object({ apgPensionDeclarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    tbValidator('param', Type.Object({ apgPensionDeclarationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('confirm'), Type.Literal('cancel')], {
          description: 'The action to perform on the apg pensiondeclaration',
          readOnly: false,
        }),
        id: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/message',
    tbValidator('param', Type.Object({ apgPensionDeclarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/overview',
    tbValidator('param', Type.Object({ apgPensionDeclarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/download',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/errors',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/exportAuditTrail',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/results',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverview',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportJournalNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportVoucherNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportDescription: Type.Optional(Type.String()),
        reportYear: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportPeriodNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverviewperemployment',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportJournalNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportVoucherNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportDescription: Type.Optional(Type.String()),
        reportYear: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportPeriodNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        reportDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/send',
    tbValidator('param', Type.Object({ journalrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrollruns',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Union([Type.Literal('confirm'), Type.Literal('cancel')], {
            description: 'The action to perform on the payroll run',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    tbValidator('param', Type.Object({ noteId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/sepafiles/:sepafileId',
    tbValidator('param', Type.Object({ sepafileId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        paymentType: Type.Optional(
          Type.Union([Type.Literal('Other'), Type.Literal('Salary')], { default: 'Salary' }),
        ),
        batchBooking: Type.Optional(
          Type.Union(
            [
              Type.Literal('BtchBookgExclude'),
              Type.Literal('BtchBookgTrue'),
              Type.Literal('BtchBookgFalse'),
            ],
            { default: 'BtchBookgExclude' },
          ),
        ),
        requestedExecutionDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/BalanceSheet',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/defaultset',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/errorsandwarnings',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/journalentriesperdistributionunitoverviews',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/paymentoverviews',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payrollcontrolregister',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payslips',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/results',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/runoverviews',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/sepafiles',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/totalsepafile',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        paymentType: Type.Optional(
          Type.Union([Type.Literal('Other'), Type.Literal('Salary')], { default: 'Salary' }),
        ),
        batchBooking: Type.Optional(
          Type.Union(
            [
              Type.Literal('BtchBookgExclude'),
              Type.Literal('BtchBookgTrue'),
              Type.Literal('BtchBookgFalse'),
            ],
            { default: 'BtchBookgExclude' },
          ),
        ),
        requestedExecutionDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/undo',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/wagesheets',
    tbValidator('param', Type.Object({ payrollrunId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Union([Type.Literal('confirm'), Type.Literal('cancel')], {
            description: 'The action to perform on the payroll tax return',
            readOnly: false,
          }),
          id: Type.String({
            format: 'uuid',
            pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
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
    tbValidator('param', Type.Object({ messageReference: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('confirm'), Type.Literal('cancel')], {
          description: 'The action to perform on the payroll tax return',
          readOnly: false,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:messageReference/sendresponsemessagebymessagereference',
    tbValidator('param', Type.Object({ messageReference: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        responseMessageFile: Type.Optional(
          Type.String({
            description: 'base64 encoded xml file of the response message',
            examples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/ideal',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/idealPaymentStatus',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/message',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/overview',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/sendresponsemessage',
    tbValidator('param', Type.Object({ payrolltaxreturnId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        responseMessageFile: Type.Optional(
          Type.String({
            description: 'base64 encoded xml file of the response message',
            examples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    tbValidator('param', Type.Object({ upaPensionDeclarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    tbValidator('param', Type.Object({ upaPensionDeclarationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('confirm'), Type.Literal('cancel')], {
          description: 'The action to perform on the upa pensiondeclaration',
          readOnly: false,
        }),
        id: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId/message',
    tbValidator('param', Type.Object({ upaPensionDeclarationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulatedbasicjournalresultsreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportType: Type.Union([
          Type.Literal('nonAggregated'),
          Type.Literal('aggregatedPerGeneralLedgerAccount'),
        ]),
        groupingType: Type.Union([
          Type.Literal('perPeriod'),
          Type.Literal('perDistributionUnit'),
          Type.Literal('perPeriodPerDistributionUnit'),
        ]),
        startPeriod: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        endPeriod: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulationsandbalancesreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportType: Type.Union([
          Type.Literal('baseForCalculationBalancesAtStartOfYear'),
          Type.Literal('leaveBalancesAtStartOfYear'),
          Type.Literal('leaveAccrualWithinYear'),
        ]),
        reportYear: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        includeEmploymentsThatEndedBeforeStartOfTheYear: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualpayrolltaxreturnreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportYear: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualwagesheetreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportYear: Type.Optional(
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
        startPeriod: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endPeriod: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations/initiate',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/attachmentsofearningsreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportYear: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/auditTrail/PayrollPeriodData',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ pattern: 'date', examples: ['2020-08-01'] }),
        endDate: Type.String({ pattern: 'date', examples: ['2020-08-31'] }),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/availablepayrollcomponentsets',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/deviatingpremiumswab',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportYear: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/employmentPayrollDataAuditTrail',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ pattern: 'date', examples: ['2020-08-01'] }),
        endDate: Type.String({ pattern: 'date', examples: ['2020-08-31'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns/initiate',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriodDataAuditTrail',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ pattern: 'date', examples: ['2020-08-01'] }),
        endDate: Type.String({ pattern: 'date', examples: ['2020-08-31'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriods/:payrollPeriodId/payrollperioddata',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        payrollPeriodId: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        payslipType: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        payrollComponentSet: Type.Optional(Type.String({ format: 'uuid' })),
        payrollComponentCategory: Type.Optional(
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
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolladministrationsettingsreport',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        reportYear: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollcomponents/year/:year',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/compare',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        payrollPeriodId: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/initialise',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/minimized',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/:payrollPeriodId/payrollresults',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        payrollPeriodId: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        payrollComponents: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { examples: ['70,151,12'] },
          ),
        ),
        payrollComponentSet: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollprocessoverview',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        payrollPeriodIdStart: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        payrollPeriodIdEnd: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/initiate',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/:periodId/initiationvalues',
    tbValidator(
      'param',
      Type.Object({ payrollAdministrationId: Type.String(), periodId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        payrollrunId: Type.String({ format: 'uuid' }),
        payrollPeriodId: Codec(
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/initiate',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/:payrolltaxreturnId/sepafile',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        payrolltaxreturnId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('query', Type.Object({ requestedExecutionDate: Type.String({ format: 'date' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/periodreadyforpayroll',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations/initiate',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements',
    tbValidator('param', Type.Object({ payrollAdministrationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements/:year',
    tbValidator(
      'param',
      Type.Object({
        payrollAdministrationId: Type.String({ format: 'uuid' }),
        year: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        includeEmployeeSelfService: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/users/downloadrequests',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    tbValidator('param', Type.Object({ downloadRequestId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    tbValidator('param', Type.Object({ downloadRequestId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId/file',
    tbValidator('param', Type.Object({ downloadRequestId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    tbValidator('param', Type.Object({ employerUserId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    tbValidator('param', Type.Object({ employerUserId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/employers',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId/integrations/:applicationId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ format: 'uuid' }),
        applicationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId/integrations/:applicationId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ format: 'uuid' }),
        applicationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations/:applicationId/logo',
    tbValidator(
      'param',
      Type.Object({ applicationId: Type.String({ format: 'uuid' }), userId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/notificationsettings',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId/notificationsettings',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/workflows/:workflowId/transition',
    tbValidator('param', Type.Object({ workflowId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    tbValidator(
      'param',
      Type.Object({ workflowTriggerMappingId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    tbValidator(
      'param',
      Type.Object({ workflowTriggerMappingId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    tbValidator(
      'param',
      Type.Object({ workflowTriggerMappingId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualorganizationalentities',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualwages',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualworkinghours',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/administrations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/announcements',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications/:applicationId/users',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        applicationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assessments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assignedworkflows',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/auditTrail/EmployeeData',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ pattern: 'date', examples: ['2020-08-01'] }),
        endDate: Type.String({ pattern: 'date', examples: ['2020-08-31'] }),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/authorizations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/benefitinkindtypes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/benefitinkindtypes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/billableitems',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/conceptemployees',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees/selfservice',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/contractcodes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/contractcodes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customfields',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customfields',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customholidays',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customholidays',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboard',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboardLicenses',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/dashboardLicenses',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/datanewbusinesstoken',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/departments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/departments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/authorizations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/authorizations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          canWrite: Type.Optional(
            Type.Object(
              {
                departmentManager: Type.Optional(
                  Type.Boolean({ examples: [false], readOnly: false }),
                ),
                employee: Type.Optional(Type.Boolean({ examples: [false], readOnly: false })),
                employer: Type.Optional(Type.Boolean({ examples: [false], readOnly: false })),
                provider: Type.Optional(Type.Boolean({ examples: [true], readOnly: false })),
              },
              {
                description:
                  'This object describes the authorization per category for each role.\n',
              },
            ),
          ),
          category: Type.Optional(
            Type.String({
              description: 'The category\n',
              examples: ['Arbeidsovereenkomst'],
              readOnly: false,
            }),
          ),
          isAuthorizaionEditRestricted: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the authorizations of the category can be edited or not.\n',
              readOnly: true,
            }),
          ),
          isTemplate: Type.Optional(
            Type.Boolean({
              description: 'Indicates whether the category is a template.\n',
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/completedossier',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents/completedossier/initiate',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId/audittrail',
    tbValidator(
      'param',
      Type.Object({ documentId: Type.String(), employerId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates/:documentId/generatedocuments',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), documentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationfurtherindications',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationfurtherindications',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationtypes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationtypes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailidentities',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities/verify',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String({ format: 'uuid' }), emailTemplateId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        emailtemplateId: Type.String({ format: 'uuid' }),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String(), emailTemplateId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ emailtemplateId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    tbValidator(
      'param',
      Type.Object({ employerId: Type.String(), emailTemplateId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ emailtemplateId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'x-reportinput': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/actualpartners',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/children',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/contacts',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/WageProposals',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/actualbenefitsanddeductions',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/benefitsanddeductions',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/absences',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/availablehours',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leave',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leaverequests',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/comprehensive',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-01-01'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations/withattachment',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/lastmodifiedversionnumbers',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/leaverequests',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/minimized',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/wages',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/selfservice',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/employees/selfservice',
    tbValidator('param', Type.Object({ employerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employmenttemplates',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/externaltenants',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/functions',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/functions',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leave',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leave/proposedleavehours',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ pattern: 'date', examples: ['2022-08-01'] })),
        endDate: Type.Optional(Type.String({ pattern: 'date', examples: ['2022-08-07'] })),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavePolicies',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leavePolicies',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/leavePolicies',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2020-12-31'] })),
        leaveType: Type.Optional(
          Type.Array(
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
        ),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances/grouped',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referenceDate: Type.Optional(Type.String({ format: 'date', examples: ['2020-12-31'] })),
        leaveType: Type.Optional(
          Type.Array(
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
        ),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupBy: Type.Union([Type.Literal('Department'), Type.Literal('Function')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    tbValidator(
      'param',
      Type.Object({ leaveTypeId: Type.String({ format: 'uuid' }), employerId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    tbValidator(
      'param',
      Type.Object({ leaveTypeId: Type.String({ format: 'uuid' }), employerId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/logo',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/logo',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo/:version',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        version: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/modules',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    tbValidator(
      'param',
      Type.Object({
        nationalHolidayId: Type.String({ format: 'uuid' }),
        employerId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    tbValidator(
      'param',
      Type.Object({
        nationalHolidayId: Type.String({ format: 'uuid' }),
        employerId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/notes',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notifications',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/payrolladministrations',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/proforma',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/proforma/initialize',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo/:version',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        version: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/useraccessibledepartments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/departments',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/invite',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/link',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/:userId/authorizations',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/authorizations',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/departments',
    tbValidator(
      'param',
      Type.Object({
        employerId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('link'), Type.Literal('unlink')], {
              description: 'The action to perform.',
              readOnly: false,
            }),
          ),
          departmentId: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern: '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
              description: 'The unique identifier (GUID/UUID) of the department',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
          ),
          hasAccessToSubDepartments: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
              examples: [false],
              readOnly: false,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflows',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflowtriggermappings',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/workflowtriggermappings',
    tbValidator('param', Type.Object({ employerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/agebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/wagebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    tbValidator('param', Type.Object({ leavePolicyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/notificationsets/:notificationSetId',
    tbValidator('param', Type.Object({ notificationSetId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/users/:providerUserId/configuredexternaltenant',
    tbValidator('param', Type.Object({ providerUserId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/users/:providerUserId/configuredexternaltenant',
    tbValidator('param', Type.Object({ providerUserId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/applicationsets',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/applicationsets',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizations',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizationsets',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/billableitems',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailidentities',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities/verify',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates/:emailTemplateId',
    tbValidator(
      'param',
      Type.Object({ providerId: Type.String({ format: 'uuid' }), emailTemplateId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        emailtemplateId: Type.String({ format: 'uuid' }),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/employers',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/externaltenants',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/leavePolicies',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo/:version',
    tbValidator(
      'param',
      Type.Object({
        providerId: Type.String({ format: 'uuid' }),
        version: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/notificationsets',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/payrollprocessstatus',
    tbValidator('param', Type.Object({ providerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        payrollPeriodId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
