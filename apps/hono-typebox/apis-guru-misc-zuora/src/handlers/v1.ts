import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/accounting-codes',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-codes',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-codes/:ac-id',
    tbValidator('param', Type.Object({ 'ac-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id',
    tbValidator('param', Type.Object({ 'ac-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-codes/:ac-id',
    tbValidator('param', Type.Object({ 'ac-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/activate',
    tbValidator('param', Type.Object({ 'ac-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/deactivate',
    tbValidator('param', Type.Object({ 'ac-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-periods',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods/:ap-id',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-periods/:ap-id',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/close',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/pending-close',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/reopen',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/run-trial-balance',
    tbValidator('param', Type.Object({ 'ap-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/billing-documents/files/deletion-jobs',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/billing-documents/files/deletion-jobs/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key/summary',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:id/billing-documents/generate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/amend',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/create',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/delete',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/execute',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/generate',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/query',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/queryMore',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/subscribe',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/update',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/subscriptions/:subscription-id',
    tbValidator('param', Type.Object({ 'subscription-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/:amendment-key',
    tbValidator('param', Type.Object({ 'amendment-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/async-jobs/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders',
    tbValidator(
      'query',
      Type.Object({
        returnIds: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders/preview',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attachments',
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String()),
        associatedObjectType: Type.Union([
          Type.Literal('Account'),
          Type.Literal('Invoice'),
          Type.Literal('Subscription'),
          Type.Literal('CreditMemo'),
          Type.Literal('DebitMemo'),
        ]),
        associatedObjectKey: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'The file to be attached. Files with the following extensions are supported: .pdf, .csv, .png, .xlsx, .xls, .doc, .docx, .msg, .jpg, .txt, .htm, .html, .eml, .pptx, .gif, .rtf, .xml, .jpeg, .log, .cls\n\nThe maximum file size is 4 MB.\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:attachment-id',
    tbValidator('param', Type.Object({ 'attachment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/attachments/:attachment-id',
    tbValidator('param', Type.Object({ 'attachment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/attachments/:attachment-id',
    tbValidator('param', Type.Object({ 'attachment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:object-type/:object-key',
    tbValidator(
      'param',
      Type.Object({
        'object-type': Type.Union([
          Type.Literal('account'),
          Type.Literal('invoice'),
          Type.Literal('subscription'),
          Type.Literal('creditmemo'),
          Type.Literal('debitmemo'),
        ]),
        'object-key': Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bill-runs/:billRunId/emails',
    tbValidator('param', Type.Object({ billRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-documents',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accountId: Type.String({ format: 'uuid' }),
        documentDate: Type.Optional(Type.String({ format: 'date' })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Draft'),
            Type.Literal('Posted'),
            Type.Literal('Canceled'),
            Type.Literal('Error'),
          ]),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing-preview-runs',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-preview-runs/:billingPreviewRunId',
    tbValidator('param', Type.Object({ billingPreviewRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bulk',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'File containing data about the mass action you want to perform. The file requirements are the same as when uploading a file through the Mass Updater in the Zuora UI. The file must be a `.csv` file or a zipped `.csv` file.\n\nThe maximum file size is 4 MB.\n\nThe data in the file must be formatted according to the mass action type you want to perform.\n',
        }),
        params: Type.String({
          description:
            'Container for the following fields. You must format this parameter as a JSON object.\n\n* `actionType` (string, **Required**) - Type of mass action you want to perform. The following mass actions are supported: `UpdateAccountingCode`, `CreateRevenueSchedule`, `UpdateRevenueSchedule`, `DeleteRevenueSchedule`, `ImportFXRate`, and `MPU`.\n\n* `checksum` (string) - An MD5 checksum that is used to validate the integrity of\n  the uploaded file. The checksum is a 32-character string.\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk/:bulk-key',
    tbValidator('param', Type.Object({ 'bulk-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bulk/:bulk-key/stop',
    tbValidator('param', Type.Object({ 'bulk-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/product/:product-id',
    tbValidator('param', Type.Object({ 'product-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/products',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalog/products/:product-id/share',
    tbValidator('param', Type.Object({ 'product-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/subscription-charges/:charge-key',
    tbValidator('param', Type.Object({ 'charge-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/:crs-number',
    tbValidator('param', Type.Object({ 'crs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        apiaccesskeyid: Type.String(),
        apisecretaccesskey: Type.String(),
        'content-type': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/contacts/:contactId/scrub',
    tbValidator('param', Type.Object({ contactId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accountId: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        autoApplyUponPosting: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        creditMemoDate: Type.Optional(Type.String({ format: 'date' })),
        currency: Type.Optional(Type.String()),
        excludeFromAutoApplyRules: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        number: Type.Optional(Type.String()),
        referredInvoiceId: Type.Optional(Type.String()),
        refundAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Draft'),
            Type.Literal('Posted'),
            Type.Literal('Canceled'),
            Type.Literal('Error'),
            Type.Literal('PendingForTax'),
            Type.Literal('Generating'),
            Type.Literal('CancelInProgress'),
          ]),
        ),
        targetDate: Type.Optional(Type.String({ format: 'date' })),
        taxAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        totalTaxExemptAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        transferredToAccounting: Type.Optional(
          Type.Union([
            Type.Literal('Processing'),
            Type.Literal('Yes'),
            Type.Literal('No'),
            Type.Literal('Error'),
            Type.Literal('Ignore'),
          ]),
        ),
        unappliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/creditmemos/:creditMemoId',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/apply',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/cancel',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/emails',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/files',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({ description: 'The PDF file to upload for the credit memo.\n' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        id: Type.Optional(Type.String()),
        refundAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        serviceEndDate: Type.Optional(Type.String({ format: 'date' })),
        serviceStartDate: Type.Optional(Type.String({ format: 'date' })),
        sku: Type.Optional(Type.String()),
        skuName: Type.Optional(Type.String()),
        sourceItemId: Type.Optional(Type.String()),
        subscriptionId: Type.Optional(Type.String()),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid',
    tbValidator('param', Type.Object({ cmitemid: Type.String(), creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid/taxation-items',
    tbValidator('param', Type.Object({ cmitemid: Type.String(), creditMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid',
    tbValidator('param', Type.Object({ partid: Type.String(), creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts',
    tbValidator('param', Type.Object({ partid: Type.String(), creditMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts/:itempartid',
    tbValidator(
      'param',
      Type.Object({
        partid: Type.String(),
        itempartid: Type.String(),
        creditMemoId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/pdfs',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/post',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/taxationitems',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unapply',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unpost',
    tbValidator('param', Type.Object({ creditMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditmemoId/refunds',
    tbValidator('param', Type.Object({ creditmemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-exchange-rates/:currency',
    tbValidator('param', Type.Object({ currency: Type.String() })),
    tbValidator('query', Type.Object({ startDate: Type.String(), endDate: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accountId: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        balance: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        beAppliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        currency: Type.Optional(Type.String()),
        debitMemoDate: Type.Optional(Type.String({ format: 'date' })),
        dueDate: Type.Optional(Type.String({ format: 'date' })),
        number: Type.Optional(Type.String()),
        referredInvoiceId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Draft'),
            Type.Literal('Posted'),
            Type.Literal('Canceled'),
            Type.Literal('Error'),
            Type.Literal('PendingForTax'),
            Type.Literal('Generating'),
            Type.Literal('CancelInProgress'),
          ]),
        ),
        targetDate: Type.Optional(Type.String({ format: 'date' })),
        taxAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        totalTaxExemptAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/debitmemos/:debitMemoId',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/application-parts',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/cancel',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/collect',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/emails',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/files',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({ description: 'The PDF file to upload for the debit memo.\n' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        beAppliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        id: Type.Optional(Type.String()),
        serviceEndDate: Type.Optional(Type.String({ format: 'date' })),
        serviceStartDate: Type.Optional(Type.String({ format: 'date' })),
        sku: Type.Optional(Type.String()),
        skuName: Type.Optional(Type.String()),
        sourceItemId: Type.Optional(Type.String()),
        subscriptionId: Type.Optional(Type.String()),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid',
    tbValidator('param', Type.Object({ dmitemid: Type.String(), debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid/taxation-items',
    tbValidator('param', Type.Object({ dmitemid: Type.String(), debitMemoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/pdfs',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/post',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/taxationitems',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/unpost',
    tbValidator('param', Type.Object({ debitMemoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/describe/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/document-properties',
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/document-properties/:documentPropertiesId',
    tbValidator('param', Type.Object({ documentPropertiesId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/document-properties/:documentPropertiesId',
    tbValidator('param', Type.Object({ documentPropertiesId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/document-properties/:documentType/:documentId',
    tbValidator(
      'param',
      Type.Object({
        documentType: Type.Union([
          Type.Literal('Invoice'),
          Type.Literal('CreditMemo'),
          Type.Literal('DebitMemo'),
        ]),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities',
    tbValidator('query', Type.Object({ provisioned: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entities',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id/provision',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entity-connections',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.Union([Type.Literal('inbound'), Type.Literal('outbound')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entity-connections',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/accept',
    tbValidator('param', Type.Object({ 'connection-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/deny',
    tbValidator('param', Type.Object({ 'connection-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/disconnect',
    tbValidator('param', Type.Object({ 'connection-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file-id',
    tbValidator('param', Type.Object({ 'file-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/chargeback',
    tbValidator('param', Type.Object({ 'payment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/reject',
    tbValidator('param', Type.Object({ 'payment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/settle',
    tbValidator('param', Type.Object({ 'payment-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hmac-signatures',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/hostedpages',
    tbValidator('query', Type.Object({ versionNumber: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/application-parts',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/creditmemos',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/debitmemos',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/emails',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/files',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/files',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({ description: 'The PDF file to upload for the invoice.\n' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items/:itemId/taxation-items',
    tbValidator('param', Type.Object({ invoiceId: Type.String(), itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/reverse',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/write-off',
    tbValidator('param', Type.Object({ invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-entries',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/journal-runs/:jr-number',
    tbValidator('param', Type.Object({ 'jr-number': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/:je-number',
    tbValidator('param', Type.Object({ 'je-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-entries/:je-number',
    tbValidator('param', Type.Object({ 'je-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/basic-information',
    tbValidator('param', Type.Object({ 'je-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/cancel',
    tbValidator('param', Type.Object({ 'je-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-runs',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-runs/:jr-number',
    tbValidator('param', Type.Object({ 'jr-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-runs/:jr-number',
    tbValidator('param', Type.Object({ 'jr-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-runs/:jr-number/cancel',
    tbValidator('param', Type.Object({ 'jr-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/callout',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endTime: Type.Optional(Type.String({ format: 'date-time' })),
        startTime: Type.Optional(Type.String({ format: 'date-time' })),
        objectId: Type.Optional(Type.String()),
        failedOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        eventCategory: Type.Optional(Type.String()),
        includeResponseContent: Type.Optional(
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/email',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endTime: Type.Optional(Type.String({ format: 'date-time' })),
        startTime: Type.Optional(Type.String({ format: 'date-time' })),
        objectId: Type.Optional(Type.String()),
        failedOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        eventCategory: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/account',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/account/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/account/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/account/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/amendment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/amendment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/amendment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/bill-run',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/bill-run/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/bill-run/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/bill-run/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/communication-profile/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/contact',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/contact/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/contact/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/contact/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/credit-balance-adjustment',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/credit-balance-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/credit-balance-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/export',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/export/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/feature',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/import',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        File: Type.String({ description: 'The data to import.\n' }),
        ImportType: Type.Union(
          [
            Type.Literal('Usage'),
            Type.Literal('Payment'),
            Type.Literal('Quote'),
            Type.Literal('TaxationDetail'),
            Type.Literal('UpdateAccountingCode'),
            Type.Literal('CreateRevenueSchedule'),
            Type.Literal('UpdateRevenueSchedule'),
            Type.Literal('DeleteRevenueSchedule'),
            Type.Literal('ImportFXRate'),
          ],
          { description: 'The type of data to import.\n' },
        ),
        Name: Type.String({ description: 'A descriptive name for the import.\n' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/import/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-adjustment',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-item-adjustment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-payment',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split-item/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment-method',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-snapshot/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-transaction-log/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment-method/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment-method/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-transaction-log/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan-charge',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge-tier/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge-tier/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan-charge/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge-tier/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/rate-plan-charge/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/refund',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-invoice-payment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-transaction-log/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/refund/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/refund/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription-product-feature/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'x-zuora-wsdl-version': Type.Optional(Type.String({ default: '79' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/subscription/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/subscription/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/taxation-item',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/taxation-item/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/taxation-item/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/taxation-item/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/unit-of-measure',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/unit-of-measure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/unit-of-measure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/unit-of-measure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/usage',
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/usage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/usage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rejectUnknownFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/usage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/billing-preview',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/invoice-collect',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order-line-items/bulk',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/order-line-items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/order-line-items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateFilterOption: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders',
    tbValidator(
      'query',
      Type.Object({
        returnIds: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/invoiceOwner/:accountNumber',
    tbValidator('param', Type.Object({ accountNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateFilterOption: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders/preview',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscription/:subscriptionNumber',
    tbValidator('param', Type.Object({ subscriptionNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateFilterOption: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscriptionOwner/:accountNumber',
    tbValidator('param', Type.Object({ accountNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateFilterOption: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/term/:subscriptionNumber',
    tbValidator('param', Type.Object({ subscriptionNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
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
        page: Type.Optional(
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
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber',
    tbValidator('param', Type.Object({ orderNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/orders/:orderNumber',
    tbValidator('param', Type.Object({ orderNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/customFields',
    tbValidator('param', Type.Object({ orderNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/evergreenMetrics/:subscriptionNumber',
    tbValidator(
      'param',
      Type.Object({ orderNumber: Type.String(), subscriptionNumber: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/ramp-metrics',
    tbValidator('param', Type.Object({ orderNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/triggerDates',
    tbValidator('param', Type.Object({ orderNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/credit-cards',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/credit-cards/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/credit-cards/:payment-method-id',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/decryption',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-methods/:payment-method-id',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/authorize',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id/profiles',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeAll: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/cancel',
    tbValidator(
      'param',
      Type.Object({
        'payment-method-id': Type.String(),
        'profile-number': Codec(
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/expire',
    tbValidator(
      'param',
      Type.Object({
        'payment-method-id': Type.String(),
        'profile-number': Codec(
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/scrub',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/verify',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/voidAuthorize',
    tbValidator('param', Type.Object({ 'payment-method-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Pending'),
            Type.Literal('Processing'),
            Type.Literal('Completed'),
            Type.Literal('Error'),
            Type.Literal('Canceled'),
          ]),
        ),
        targetDate: Type.Optional(Type.String({ format: 'date' })),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-runs',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId',
    tbValidator('param', Type.Object({ paymentRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-runs/:paymentRunId',
    tbValidator('param', Type.Object({ paymentRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-runs/:paymentRunId',
    tbValidator('param', Type.Object({ paymentRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/data',
    tbValidator('param', Type.Object({ paymentRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/summary',
    tbValidator('param', Type.Object({ paymentRunId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentgateways',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accountId: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        creditBalanceAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        currency: Type.Optional(Type.String()),
        effectiveDate: Type.Optional(Type.String({ format: 'date-time' })),
        number: Type.Optional(Type.String()),
        refundAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Draft'),
            Type.Literal('Processing'),
            Type.Literal('Processed'),
            Type.Literal('Error'),
            Type.Literal('Canceled'),
            Type.Literal('Posted'),
          ]),
        ),
        type: Type.Optional(Type.Union([Type.Literal('External'), Type.Literal('Electronic')])),
        unappliedAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/apply',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/cancel',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid',
    tbValidator('param', Type.Object({ partid: Type.String(), paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts',
    tbValidator('param', Type.Object({ partid: Type.String(), paymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts/:itempartid',
    tbValidator(
      'param',
      Type.Object({ partid: Type.String(), itempartid: Type.String(), paymentId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/refunds',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/transfer',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/unapply',
    tbValidator('param', Type.Object({ paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/document',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber',
    tbValidator('param', Type.Object({ rampNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber/ramp-metrics',
    tbValidator('param', Type.Object({ rampNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rateplan/:product_id/productRatePlan',
    tbValidator('param', Type.Object({ product_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accountId: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdById: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        methodType: Type.Optional(
          Type.Union([
            Type.Literal('ACH'),
            Type.Literal('Cash'),
            Type.Literal('Check'),
            Type.Literal('CreditCard'),
            Type.Literal('PayPal'),
            Type.Literal('WireTransfer'),
            Type.Literal('DebitCard'),
            Type.Literal('CreditCardReferenceTransaction'),
            Type.Literal('BankTransfer'),
            Type.Literal('Other'),
          ]),
        ),
        number: Type.Optional(Type.String()),
        paymentId: Type.Optional(Type.String()),
        refundDate: Type.Optional(Type.String({ format: 'date' })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Processed'),
            Type.Literal('Canceled'),
            Type.Literal('Error'),
            Type.Literal('Processing'),
          ]),
        ),
        type: Type.Optional(Type.Union([Type.Literal('External'), Type.Literal('Electronic')])),
        updatedById: Type.Optional(Type.String()),
        updatedDate: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/refunds/:refund-id/reconcile',
    tbValidator('param', Type.Object({ 'refund-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId',
    tbValidator('param', Type.Object({ refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId',
    tbValidator('param', Type.Object({ refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/refunds/:refundId',
    tbValidator('param', Type.Object({ refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId/cancel',
    tbValidator('param', Type.Object({ refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts',
    tbValidator('param', Type.Object({ refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid',
    tbValidator('param', Type.Object({ refundpartid: Type.String(), refundId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts',
    tbValidator('param', Type.Object({ refundpartid: Type.String(), refundId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts/:itempartid',
    tbValidator(
      'param',
      Type.Object({
        itempartid: Type.String(),
        refundpartid: Type.String(),
        refundId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/revenue-schedules/:rs-number',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/:event-number',
    tbValidator('param', Type.Object({ 'event-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/charge-revenue-summaries/:crs-number',
    tbValidator('param', Type.Object({ 'crs-number': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-events/:event-number',
    tbValidator('param', Type.Object({ 'event-number': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-events/:event-number',
    tbValidator('param', Type.Object({ 'event-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/product-charges/:charge-key',
    tbValidator('param', Type.Object({ 'charge-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/subscription-charges/:charge-key',
    tbValidator('param', Type.Object({ 'charge-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    tbValidator('param', Type.Object({ 'cmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    tbValidator('param', Type.Object({ 'cmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id/distribute-revenue-with-date-range',
    tbValidator('param', Type.Object({ 'cmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    tbValidator('param', Type.Object({ 'dmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    tbValidator('param', Type.Object({ 'dmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id/distribute-revenue-with-date-range',
    tbValidator('param', Type.Object({ 'dmi-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    tbValidator('param', Type.Object({ 'invoice-item-adj-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    tbValidator('param', Type.Object({ 'invoice-item-adj-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key/distribute-revenue-with-date-range',
    tbValidator('param', Type.Object({ 'invoice-item-adj-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    tbValidator('param', Type.Object({ 'invoice-item-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    tbValidator('param', Type.Object({ 'invoice-item-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id/distribute-revenue-with-date-range',
    tbValidator('param', Type.Object({ 'invoice-item-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/product-charges/:charge-key/:account-key',
    tbValidator(
      'param',
      Type.Object({ 'account-key': Type.String(), 'charge-key': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    tbValidator('param', Type.Object({ 'charge-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    tbValidator('param', Type.Object({ 'charge-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/:rs-number',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/revenue-schedules/:rs-number',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/basic-information',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-across-accounting-periods',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-on-specific-date',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-with-date-range',
    tbValidator('param', Type.Object({ 'rs-number': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revpro-accounting-codes',
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures/decrypt',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sequence-sets',
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sequence-sets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sequence-sets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/finance/revenue-automation-start-date',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'charge-detail': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions/preview',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator('query', Type.Object({ 'charge-detail': Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/cancel',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/renew',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/resume',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/suspend',
    tbValidator('param', Type.Object({ 'subscription-key': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key/versions/:version',
    tbValidator(
      'param',
      Type.Object({ 'subscription-key': Type.String(), version: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'charge-detail': Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramp-metrics',
    tbValidator('param', Type.Object({ subscriptionKey: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramps',
    tbValidator('param', Type.Object({ subscriptionKey: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/customFields',
    tbValidator('param', Type.Object({ subscriptionNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/versions/:version/customFields',
    tbValidator(
      'param',
      Type.Object({ subscriptionNumber: Type.String(), version: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxationitems/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxationitems/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxationitems/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/invoices/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/payments/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/usage',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.String({ description: 'The usage data to import.\n' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/usage/accounts/:account-key',
    tbValidator('param', Type.Object({ 'account-key': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 40,
              () => 'must be <= 40',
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
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/accept-access',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:username/accessible-entities',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/deny-access',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/request-access',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
