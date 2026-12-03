import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/accounting-codes',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-codes',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', v.object({ 'ac-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', v.object({ 'ac-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', v.object({ 'ac-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/activate',
    sValidator('param', v.object({ 'ac-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/deactivate',
    sValidator('param', v.object({ 'ac-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-periods',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/close',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/pending-close',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/reopen',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/run-trial-balance',
    sValidator('param', v.object({ 'ap-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/billing-documents/files/deletion-jobs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/billing-documents/files/deletion-jobs/:jobId',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key/summary',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:id/billing-documents/generate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/amend',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/create',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/delete',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/execute',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/generate',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/query',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/queryMore',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/subscribe',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/update',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/subscriptions/:subscription-id',
    sValidator('param', v.object({ 'subscription-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/:amendment-key',
    sValidator('param', v.object({ 'amendment-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/async-jobs/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders',
    sValidator(
      'query',
      v.object({
        returnIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders/preview',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attachments',
    sValidator(
      'query',
      v.object({
        description: v.optional(v.string()),
        associatedObjectType: v.picklist([
          'Account',
          'Invoice',
          'Subscription',
          'CreditMemo',
          'DebitMemo',
        ]),
        associatedObjectKey: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The file to be attached. Files with the following extensions are supported: .pdf, .csv, .png, .xlsx, .xls, .doc, .docx, .msg, .jpg, .txt, .htm, .html, .eml, .pptx, .gif, .rtf, .xml, .jpeg, .log, .cls\n\nThe maximum file size is 4 MB.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:attachment-id',
    sValidator('param', v.object({ 'attachment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/attachments/:attachment-id',
    sValidator('param', v.object({ 'attachment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/attachments/:attachment-id',
    sValidator('param', v.object({ 'attachment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:object-type/:object-key',
    sValidator(
      'param',
      v.object({
        'object-type': v.picklist([
          'account',
          'invoice',
          'subscription',
          'creditmemo',
          'debitmemo',
        ]),
        'object-key': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bill-runs/:billRunId/emails',
    sValidator('param', v.object({ billRunId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-documents',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        accountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Draft', 'Posted', 'Canceled', 'Error'])),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing-preview-runs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-preview-runs/:billingPreviewRunId',
    sValidator('param', v.object({ billingPreviewRunId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bulk',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'File containing data about the mass action you want to perform. The file requirements are the same as when uploading a file through the Mass Updater in the Zuora UI. The file must be a `.csv` file or a zipped `.csv` file.\n\nThe maximum file size is 4 MB.\n\nThe data in the file must be formatted according to the mass action type you want to perform.\n',
          ),
        ),
        params: v.pipe(
          v.string(),
          v.description(
            'Container for the following fields. You must format this parameter as a JSON object.\n\n* `actionType` (string, **Required**) - Type of mass action you want to perform. The following mass actions are supported: `UpdateAccountingCode`, `CreateRevenueSchedule`, `UpdateRevenueSchedule`, `DeleteRevenueSchedule`, `ImportFXRate`, and `MPU`.\n\n* `checksum` (string) - An MD5 checksum that is used to validate the integrity of\n  the uploaded file. The checksum is a 32-character string.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk/:bulk-key',
    sValidator('param', v.object({ 'bulk-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bulk/:bulk-key/stop',
    sValidator('param', v.object({ 'bulk-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/product/:product-id',
    sValidator('param', v.object({ 'product-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/products',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalog/products/:product-id/share',
    sValidator('param', v.object({ 'product-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/subscription-charges/:charge-key',
    sValidator('param', v.object({ 'charge-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/:crs-number',
    sValidator('param', v.object({ 'crs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections',
    sValidator(
      'header',
      v.object({
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'zuora-entity-ids': v.optional(v.string()),
        apiaccesskeyid: v.string(),
        apisecretaccesskey: v.string(),
        'content-type': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/contacts/:contactId/scrub',
    sValidator('param', v.object({ contactId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        autoApplyUponPosting: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        excludeFromAutoApplyRules: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        totalTaxExemptAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        transferredToAccounting: v.optional(
          v.picklist(['Processing', 'Yes', 'No', 'Error', 'Ignore']),
        ),
        unappliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/apply',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/cancel',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/emails',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/files',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(v.file(), v.description('The PDF file to upload for the credit memo.\n')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid',
    sValidator('param', v.object({ cmitemid: v.string(), creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid/taxation-items',
    sValidator('param', v.object({ cmitemid: v.string(), creditMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid',
    sValidator('param', v.object({ partid: v.string(), creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts',
    sValidator('param', v.object({ partid: v.string(), creditMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts/:itempartid',
    sValidator(
      'param',
      v.object({ partid: v.string(), itempartid: v.string(), creditMemoId: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/pdfs',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/post',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/taxationitems',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unapply',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unpost',
    sValidator('param', v.object({ creditMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditmemoId/refunds',
    sValidator('param', v.object({ creditmemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-exchange-rates/:currency',
    sValidator('param', v.object({ currency: v.string() })),
    sValidator('query', v.object({ startDate: v.string(), endDate: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        beAppliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        debitMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        totalTaxExemptAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/application-parts',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/cancel',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/collect',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/emails',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/files',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(v.file(), v.description('The PDF file to upload for the debit memo.\n')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        beAppliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid',
    sValidator('param', v.object({ dmitemid: v.string(), debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid/taxation-items',
    sValidator('param', v.object({ dmitemid: v.string(), debitMemoId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/pdfs',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/post',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/taxationitems',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/unpost',
    sValidator('param', v.object({ debitMemoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/describe/:object',
    sValidator('param', v.object({ object: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/document-properties',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/document-properties/:documentPropertiesId',
    sValidator('param', v.object({ documentPropertiesId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/document-properties/:documentPropertiesId',
    sValidator('param', v.object({ documentPropertiesId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/document-properties/:documentType/:documentId',
    sValidator(
      'param',
      v.object({
        documentType: v.picklist(['Invoice', 'CreditMemo', 'DebitMemo']),
        documentId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities',
    sValidator('query', v.partial(v.object({ provisioned: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entities',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/entities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id/provision',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entity-connections',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        type: v.optional(v.picklist(['inbound', 'outbound'])),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entity-connections',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/accept',
    sValidator('param', v.object({ 'connection-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/deny',
    sValidator('param', v.object({ 'connection-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/disconnect',
    sValidator('param', v.object({ 'connection-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file-id',
    sValidator('param', v.object({ 'file-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/chargeback',
    sValidator('param', v.object({ 'payment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/reject',
    sValidator('param', v.object({ 'payment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/settle',
    sValidator('param', v.object({ 'payment-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hmac-signatures',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/hostedpages',
    sValidator('query', v.partial(v.object({ versionNumber: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/application-parts',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/creditmemos',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/debitmemos',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/emails',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/files',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/files',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(v.file(), v.description('The PDF file to upload for the invoice.\n')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items/:itemId/taxation-items',
    sValidator('param', v.object({ invoiceId: v.string(), itemId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/reverse',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/write-off',
    sValidator('param', v.object({ invoiceId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-entries',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/journal-runs/:jr-number',
    sValidator('param', v.object({ 'jr-number': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/:je-number',
    sValidator('param', v.object({ 'je-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-entries/:je-number',
    sValidator('param', v.object({ 'je-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/basic-information',
    sValidator('param', v.object({ 'je-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/cancel',
    sValidator('param', v.object({ 'je-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-runs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-runs/:jr-number',
    sValidator('param', v.object({ 'jr-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-runs/:jr-number',
    sValidator('param', v.object({ 'jr-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-runs/:jr-number/cancel',
    sValidator('param', v.object({ 'jr-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/callout',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventCategory: v.optional(v.string()),
        includeResponseContent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/email',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventCategory: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/account',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/account/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/account/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/account/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/amendment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/amendment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/amendment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/bill-run',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/bill-run/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/bill-run/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/bill-run/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/communication-profile/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/contact',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/contact/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/contact/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/contact/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/credit-balance-adjustment',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/credit-balance-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/credit-balance-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/export',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/export/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/feature',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/import',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        File: v.pipe(v.file(), v.description('The data to import.\n')),
        ImportType: v.pipe(
          v.picklist([
            'Usage',
            'Payment',
            'Quote',
            'TaxationDetail',
            'UpdateAccountingCode',
            'CreateRevenueSchedule',
            'UpdateRevenueSchedule',
            'DeleteRevenueSchedule',
            'ImportFXRate',
          ]),
          v.description('The type of data to import.\n'),
        ),
        Name: v.pipe(v.string(), v.description('A descriptive name for the import.\n')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/import/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-adjustment',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-item-adjustment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-payment',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split-item/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment-method',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-snapshot/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-transaction-log/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment-method/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment-method/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-transaction-log/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan-charge',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge-tier/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge-tier/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge-tier/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/rate-plan-charge/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/refund',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-invoice-payment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-transaction-log/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/refund/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/refund/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription-product-feature/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        'x-zuora-wsdl-version': v.optional(v.string(), '79'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/subscription/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/subscription/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/taxation-item',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/taxation-item/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/taxation-item/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/taxation-item/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/unit-of-measure',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/usage',
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/usage/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/usage/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        rejectUnknownFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/usage/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/billing-preview',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/invoice-collect',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order-line-items/bulk',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/order-line-items/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/order-line-items/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders',
    sValidator(
      'query',
      v.object({
        returnIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/invoiceOwner/:accountNumber',
    sValidator('param', v.object({ accountNumber: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders/preview',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscription/:subscriptionNumber',
    sValidator('param', v.object({ subscriptionNumber: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscriptionOwner/:accountNumber',
    sValidator('param', v.object({ accountNumber: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/term/:subscriptionNumber',
    sValidator('param', v.object({ subscriptionNumber: v.string() })),
    sValidator(
      'query',
      v.object({
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber',
    sValidator('param', v.object({ orderNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/orders/:orderNumber',
    sValidator('param', v.object({ orderNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/customFields',
    sValidator('param', v.object({ orderNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/evergreenMetrics/:subscriptionNumber',
    sValidator('param', v.object({ orderNumber: v.string(), subscriptionNumber: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/ramp-metrics',
    sValidator('param', v.object({ orderNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/triggerDates',
    sValidator('param', v.object({ orderNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/credit-cards',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/credit-cards/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/credit-cards/:payment-method-id',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/decryption',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/authorize',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id/profiles',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'query',
      v.object({
        includeAll: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/cancel',
    sValidator(
      'param',
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/expire',
    sValidator(
      'param',
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/scrub',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/verify',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/voidAuthorize',
    sValidator('param', v.object({ 'payment-method-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Pending', 'Processing', 'Completed', 'Error', 'Canceled'])),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-runs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', v.object({ paymentRunId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', v.object({ paymentRunId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', v.object({ paymentRunId: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/data',
    sValidator('param', v.object({ paymentRunId: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/summary',
    sValidator('param', v.object({ paymentRunId: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentgateways',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditBalanceAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        currency: v.optional(v.string()),
        effectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(
          v.picklist(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted']),
        ),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        unappliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:paymentId',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/apply',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/cancel',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid',
    sValidator('param', v.object({ partid: v.string(), paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts',
    sValidator('param', v.object({ partid: v.string(), paymentId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts/:itempartid',
    sValidator(
      'param',
      v.object({ partid: v.string(), itempartid: v.string(), paymentId: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/refunds',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/transfer',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/unapply',
    sValidator('param', v.object({ paymentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/document',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber',
    sValidator('param', v.object({ rampNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber/ramp-metrics',
    sValidator('param', v.object({ rampNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rateplan/:product_id/productRatePlan',
    sValidator('param', v.object({ product_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        methodType: v.optional(
          v.picklist([
            'ACH',
            'Cash',
            'Check',
            'CreditCard',
            'PayPal',
            'WireTransfer',
            'DebitCard',
            'CreditCardReferenceTransaction',
            'BankTransfer',
            'Other',
          ]),
        ),
        number: v.optional(v.string()),
        paymentId: v.optional(v.string()),
        refundDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Processed', 'Canceled', 'Error', 'Processing'])),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/refunds/:refund-id/reconcile',
    sValidator('param', v.object({ 'refund-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId',
    sValidator('param', v.object({ refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId',
    sValidator('param', v.object({ refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/refunds/:refundId',
    sValidator('param', v.object({ refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId/cancel',
    sValidator('param', v.object({ refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts',
    sValidator('param', v.object({ refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid',
    sValidator('param', v.object({ refundpartid: v.string(), refundId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts',
    sValidator('param', v.object({ refundpartid: v.string(), refundId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts/:itempartid',
    sValidator(
      'param',
      v.object({ itempartid: v.string(), refundpartid: v.string(), refundId: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/revenue-schedules/:rs-number',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/:event-number',
    sValidator('param', v.object({ 'event-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/charge-revenue-summaries/:crs-number',
    sValidator('param', v.object({ 'crs-number': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-events/:event-number',
    sValidator('param', v.object({ 'event-number': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-events/:event-number',
    sValidator('param', v.object({ 'event-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/product-charges/:charge-key',
    sValidator('param', v.object({ 'charge-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/subscription-charges/:charge-key',
    sValidator('param', v.object({ 'charge-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    sValidator('param', v.object({ 'cmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    sValidator('param', v.object({ 'cmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id/distribute-revenue-with-date-range',
    sValidator('param', v.object({ 'cmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    sValidator('param', v.object({ 'dmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    sValidator('param', v.object({ 'dmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id/distribute-revenue-with-date-range',
    sValidator('param', v.object({ 'dmi-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    sValidator('param', v.object({ 'invoice-item-adj-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    sValidator('param', v.object({ 'invoice-item-adj-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key/distribute-revenue-with-date-range',
    sValidator('param', v.object({ 'invoice-item-adj-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    sValidator('param', v.object({ 'invoice-item-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    sValidator('param', v.object({ 'invoice-item-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id/distribute-revenue-with-date-range',
    sValidator('param', v.object({ 'invoice-item-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/product-charges/:charge-key/:account-key',
    sValidator('param', v.object({ 'account-key': v.string(), 'charge-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    sValidator('param', v.object({ 'charge-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    sValidator('param', v.object({ 'charge-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/:rs-number',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/revenue-schedules/:rs-number',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/basic-information',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-across-accounting-periods',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-on-specific-date',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-with-date-range',
    sValidator('param', v.object({ 'rs-number': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revpro-accounting-codes',
    sValidator(
      'header',
      v.object({
        'zuora-entity-ids': v.optional(v.string()),
        authorization: v.string(),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures/decrypt',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        name: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sequence-sets',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sequence-sets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sequence-sets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-entity-ids': v.string(),
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/finance/revenue-automation-start-date',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'charge-detail': v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions/preview',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator('query', v.partial(v.object({ 'charge-detail': v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/cancel',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/renew',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/resume',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/suspend',
    sValidator('param', v.object({ 'subscription-key': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
          'zuora-version': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key/versions/:version',
    sValidator('param', v.object({ 'subscription-key': v.string(), version: v.string() })),
    sValidator('query', v.partial(v.object({ 'charge-detail': v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramp-metrics',
    sValidator('param', v.object({ subscriptionKey: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramps',
    sValidator('param', v.object({ subscriptionKey: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/customFields',
    sValidator('param', v.object({ subscriptionNumber: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/versions/:version/customFields',
    sValidator('param', v.object({ subscriptionNumber: v.string(), version: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxationitems/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxationitems/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxationitems/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/invoices/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/payments/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/usage',
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The usage data to import.\n')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/usage/accounts/:account-key',
    sValidator('param', v.object({ 'account-key': v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 40 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(40),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/accept-access',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:username/accessible-entities',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/deny-access',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/request-access',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)),
          'zuora-entity-ids': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
