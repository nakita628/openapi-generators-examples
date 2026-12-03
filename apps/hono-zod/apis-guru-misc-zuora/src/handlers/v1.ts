import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/accounting-codes',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(300)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-codes',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', z.object({ 'ac-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', z.object({ 'ac-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-codes/:ac-id',
    sValidator('param', z.object({ 'ac-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/activate',
    sValidator('param', z.object({ 'ac-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-codes/:ac-id/deactivate',
    sValidator('param', z.object({ 'ac-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(300)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounting-periods',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounting-periods/:ap-id',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/close',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/pending-close',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/reopen',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounting-periods/:ap-id/run-trial-balance',
    sValidator('param', z.object({ 'ap-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/billing-documents/files/deletion-jobs',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/billing-documents/files/deletion-jobs/:jobId',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-key/summary',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:id/billing-documents/generate',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/amend',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/create',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/delete',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/execute',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/generate',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/query',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/queryMore',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/subscribe',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/action/update',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/subscriptions/:subscription-id',
    sValidator('param', z.object({ 'subscription-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/amendments/:amendment-key',
    sValidator('param', z.object({ 'amendment-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/async-jobs/:jobId',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders',
    sValidator('query', z.object({ returnIds: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/async/orders/preview',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attachments',
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        associatedObjectType: z.enum([
          'Account',
          'Invoice',
          'Subscription',
          'CreditMemo',
          'DebitMemo',
        ]),
        associatedObjectKey: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The file to be attached. Files with the following extensions are supported: .pdf, .csv, .png, .xlsx, .xls, .doc, .docx, .msg, .jpg, .txt, .htm, .html, .eml, .pptx, .gif, .rtf, .xml, .jpeg, .log, .cls\n\nThe maximum file size is 4 MB.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:attachment-id',
    sValidator('param', z.object({ 'attachment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/attachments/:attachment-id',
    sValidator('param', z.object({ 'attachment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/attachments/:attachment-id',
    sValidator('param', z.object({ 'attachment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/attachments/:object-type/:object-key',
    sValidator(
      'param',
      z.object({
        'object-type': z.enum(['account', 'invoice', 'subscription', 'creditmemo', 'debitmemo']),
        'object-key': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bill-runs/:billRunId/emails',
    sValidator('param', z.object({ billRunId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-documents',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        accountId: z.uuid(),
        documentDate: z.iso.date().exactOptional(),
        status: z.enum(['Draft', 'Posted', 'Canceled', 'Error']).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing-preview-runs',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing-preview-runs/:billingPreviewRunId',
    sValidator('param', z.object({ billingPreviewRunId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bulk',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'File containing data about the mass action you want to perform. The file requirements are the same as when uploading a file through the Mass Updater in the Zuora UI. The file must be a `.csv` file or a zipped `.csv` file.\n\nThe maximum file size is 4 MB.\n\nThe data in the file must be formatted according to the mass action type you want to perform.\n',
          }),
        params: z
          .string()
          .meta({
            description:
              'Container for the following fields. You must format this parameter as a JSON object.\n\n* `actionType` (string, **Required**) - Type of mass action you want to perform. The following mass actions are supported: `UpdateAccountingCode`, `CreateRevenueSchedule`, `UpdateRevenueSchedule`, `DeleteRevenueSchedule`, `ImportFXRate`, and `MPU`.\n\n* `checksum` (string) - An MD5 checksum that is used to validate the integrity of\n  the uploaded file. The checksum is a 32-character string.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk/:bulk-key',
    sValidator('param', z.object({ 'bulk-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bulk/:bulk-key/stop',
    sValidator('param', z.object({ 'bulk-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/product/:product-id',
    sValidator('param', z.object({ 'product-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalog/products',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalog/products/:product-id/share',
    sValidator('param', z.object({ 'product-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/subscription-charges/:charge-key',
    sValidator('param', z.object({ 'charge-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/charge-revenue-summaries/:crs-number',
    sValidator('param', z.object({ 'crs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        apiaccesskeyid: z.string(),
        apisecretaccesskey: z.string(),
        'content-type': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/contacts/:contactId/scrub',
    sValidator('param', z.object({ contactId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        appliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        autoApplyUponPosting: z.stringbool().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        creditMemoDate: z.iso.date().exactOptional(),
        currency: z.string().exactOptional(),
        excludeFromAutoApplyRules: z.stringbool().exactOptional(),
        number: z.string().exactOptional(),
        referredInvoiceId: z.string().exactOptional(),
        refundAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        status: z
          .enum([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ])
          .exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        taxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        totalTaxExemptAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        transferredToAccounting: z
          .enum(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
          .exactOptional(),
        unappliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/creditmemos/:creditMemoId',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/apply',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/cancel',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/emails',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/files',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({ description: 'The PDF file to upload for the credit memo.\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        appliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        refundAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        serviceEndDate: z.iso.date().exactOptional(),
        serviceStartDate: z.iso.date().exactOptional(),
        sku: z.string().exactOptional(),
        skuName: z.string().exactOptional(),
        sourceItemId: z.string().exactOptional(),
        subscriptionId: z.string().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid',
    sValidator('param', z.object({ cmitemid: z.string(), creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid/taxation-items',
    sValidator('param', z.object({ cmitemid: z.string(), creditMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid',
    sValidator('param', z.object({ partid: z.string(), creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts',
    sValidator('param', z.object({ partid: z.string(), creditMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts/:itempartid',
    sValidator(
      'param',
      z.object({ partid: z.string(), itempartid: z.string(), creditMemoId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/pdfs',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/post',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditMemoId/taxationitems',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unapply',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unpost',
    sValidator('param', z.object({ creditMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/creditmemos/:creditmemoId/refunds',
    sValidator('param', z.object({ creditmemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-exchange-rates/:currency',
    sValidator('param', z.object({ currency: z.string() })),
    sValidator('query', z.object({ startDate: z.string(), endDate: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        balance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        beAppliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        currency: z.string().exactOptional(),
        debitMemoDate: z.iso.date().exactOptional(),
        dueDate: z.iso.date().exactOptional(),
        number: z.string().exactOptional(),
        referredInvoiceId: z.string().exactOptional(),
        status: z
          .enum([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ])
          .exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        taxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        totalTaxExemptAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/debitmemos/:debitMemoId',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/application-parts',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/cancel',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/collect',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/emails',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/files',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({ description: 'The PDF file to upload for the debit memo.\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        beAppliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        serviceEndDate: z.iso.date().exactOptional(),
        serviceStartDate: z.iso.date().exactOptional(),
        sku: z.string().exactOptional(),
        skuName: z.string().exactOptional(),
        sourceItemId: z.string().exactOptional(),
        subscriptionId: z.string().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid',
    sValidator('param', z.object({ dmitemid: z.string(), debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid/taxation-items',
    sValidator('param', z.object({ dmitemid: z.string(), debitMemoId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/pdfs',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/post',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debitmemos/:debitMemoId/taxationitems',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/debitmemos/:debitMemoId/unpost',
    sValidator('param', z.object({ debitMemoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/describe/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/document-properties',
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/document-properties/:documentPropertiesId',
    sValidator('param', z.object({ documentPropertiesId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/document-properties/:documentPropertiesId',
    sValidator('param', z.object({ documentPropertiesId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/document-properties/:documentType/:documentId',
    sValidator(
      'param',
      z.object({
        documentType: z.enum(['Invoice', 'CreditMemo', 'DebitMemo']),
        documentId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities',
    sValidator('query', z.object({ provisioned: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entities',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entities/:id/provision',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entity-connections',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        type: z.enum(['inbound', 'outbound']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entity-connections',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/accept',
    sValidator('param', z.object({ 'connection-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/deny',
    sValidator('param', z.object({ 'connection-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/entity-connections/:connection-id/disconnect',
    sValidator('param', z.object({ 'connection-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file-id',
    sValidator('param', z.object({ 'file-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/chargeback',
    sValidator('param', z.object({ 'payment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/reject',
    sValidator('param', z.object({ 'payment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/settle',
    sValidator('param', z.object({ 'payment-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hmac-signatures',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/hostedpages',
    sValidator('query', z.object({ versionNumber: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/application-parts',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/creditmemos',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/debitmemos',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/emails',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/files',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/invoices/:invoiceId/files',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({ description: 'The PDF file to upload for the invoice.\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/invoices/:invoiceId/items/:itemId/taxation-items',
    sValidator('param', z.object({ invoiceId: z.string(), itemId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/reverse',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/invoices/:invoiceId/write-off',
    sValidator('param', z.object({ invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-entries',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/journal-runs/:jr-number',
    sValidator('param', z.object({ 'jr-number': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(8)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-entries/:je-number',
    sValidator('param', z.object({ 'je-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-entries/:je-number',
    sValidator('param', z.object({ 'je-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/basic-information',
    sValidator('param', z.object({ 'je-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-entries/:je-number/cancel',
    sValidator('param', z.object({ 'je-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journal-runs',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journal-runs/:jr-number',
    sValidator('param', z.object({ 'jr-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journal-runs/:jr-number',
    sValidator('param', z.object({ 'jr-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/journal-runs/:jr-number/cancel',
    sValidator('param', z.object({ 'jr-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/callout',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        objectId: z.string().exactOptional(),
        failedOnly: z.stringbool().exactOptional(),
        eventCategory: z.string().exactOptional(),
        includeResponseContent: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notification-history/email',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        objectId: z.string().exactOptional(),
        failedOnly: z.stringbool().exactOptional(),
        eventCategory: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/account',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/account/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/account/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/account/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/amendment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/amendment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/amendment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/bill-run',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/bill-run/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/bill-run/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/bill-run/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/communication-profile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/contact',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/contact/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/contact/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/contact/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/credit-balance-adjustment',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/credit-balance-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/credit-balance-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/export',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/export/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/feature',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/import',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        File: z.file().meta({ description: 'The data to import.\n' }),
        ImportType: z
          .enum([
            'Usage',
            'Payment',
            'Quote',
            'TaxationDetail',
            'UpdateAccountingCode',
            'CreateRevenueSchedule',
            'UpdateRevenueSchedule',
            'DeleteRevenueSchedule',
            'ImportFXRate',
          ])
          .meta({ description: 'The type of data to import.\n' }),
        Name: z.string().meta({ description: 'A descriptive name for the import.\n' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/import/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-adjustment',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice-item-adjustment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-item/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/invoice-payment',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice-payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split-item/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice-split/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/invoice/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/invoice/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/invoice/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/payment-method',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-snapshot/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method-transaction-log/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-method/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment-method/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment-method/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment-transaction-log/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/product-rate-plan-charge',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge-tier/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge-tier/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan-charge/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product-rate-plan/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/product/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/product/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/product/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge-tier/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan-charge/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/rate-plan-charge/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/rate-plan/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/refund',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-invoice-payment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund-transaction-log/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/refund/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/refund/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/refund/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription-product-feature/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/subscription/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'x-zuora-wsdl-version': z.string().default('79').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/subscription/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/subscription/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/taxation-item',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/taxation-item/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/taxation-item/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/taxation-item/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/unit-of-measure',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/unit-of-measure/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/object/usage',
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/object/usage/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/object/usage/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ rejectUnknownFields: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/object/usage/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/billing-preview',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/invoice-collect',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order-line-items/bulk',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/order-line-items/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/order-line-items/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders',
    sValidator('query', z.object({ returnIds: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/invoiceOwner/:accountNumber',
    sValidator('param', z.object({ accountNumber: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/orders/preview',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscription/:subscriptionNumber',
    sValidator('param', z.object({ subscriptionNumber: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/subscriptionOwner/:accountNumber',
    sValidator('param', z.object({ accountNumber: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/term/:subscriptionNumber',
    sValidator('param', z.object({ subscriptionNumber: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber',
    sValidator('param', z.object({ orderNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/orders/:orderNumber',
    sValidator('param', z.object({ orderNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/customFields',
    sValidator('param', z.object({ orderNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/evergreenMetrics/:subscriptionNumber',
    sValidator('param', z.object({ orderNumber: z.string(), subscriptionNumber: z.string() })),
    sValidator('query', z.object({ startDate: z.iso.date(), endDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderNumber/ramp-metrics',
    sValidator('param', z.object({ orderNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/orders/:orderNumber/triggerDates',
    sValidator('param', z.object({ orderNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/credit-cards',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/credit-cards/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/credit-cards/:payment-method-id',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/decryption',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-methods/:payment-method-id',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/authorize',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-methods/:payment-method-id/profiles',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator('query', z.object({ includeAll: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/cancel',
    sValidator(
      'param',
      z.object({
        'payment-method-id': z.string(),
        'profile-number': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/expire',
    sValidator(
      'param',
      z.object({
        'payment-method-id': z.string(),
        'profile-number': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/scrub',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-methods/:payment-method-id/verify',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/voidAuthorize',
    sValidator('param', z.object({ 'payment-method-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.enum(['Pending', 'Processing', 'Completed', 'Error', 'Canceled']).exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-runs',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', z.object({ paymentRunId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', z.object({ paymentRunId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-runs/:paymentRunId',
    sValidator('param', z.object({ paymentRunId: z.string() })),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/data',
    sValidator('param', z.object({ paymentRunId: z.string() })),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-runs/:paymentRunId/summary',
    sValidator('param', z.object({ paymentRunId: z.string() })),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentgateways',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        appliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        creditBalanceAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        effectiveDate: z.iso.datetime({ offset: true }).exactOptional(),
        number: z.string().exactOptional(),
        refundAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        status: z
          .enum(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted'])
          .exactOptional(),
        type: z.enum(['External', 'Electronic']).exactOptional(),
        unappliedAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/apply',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/cancel',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid',
    sValidator('param', z.object({ partid: z.string(), paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts',
    sValidator('param', z.object({ partid: z.string(), paymentId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts/:itempartid',
    sValidator(
      'param',
      z.object({ partid: z.string(), itempartid: z.string(), paymentId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/refunds',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/transfer',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:paymentId/unapply',
    sValidator('param', z.object({ paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/document',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber',
    sValidator('param', z.object({ rampNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ramps/:rampNumber/ramp-metrics',
    sValidator('param', z.object({ rampNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rateplan/:product_id/productRatePlan',
    sValidator('param', z.object({ product_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        methodType: z
          .enum([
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
          ])
          .exactOptional(),
        number: z.string().exactOptional(),
        paymentId: z.string().exactOptional(),
        refundDate: z.iso.date().exactOptional(),
        status: z.enum(['Processed', 'Canceled', 'Error', 'Processing']).exactOptional(),
        type: z.enum(['External', 'Electronic']).exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/refunds/:refund-id/reconcile',
    sValidator('param', z.object({ 'refund-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId',
    sValidator('param', z.object({ refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId',
    sValidator('param', z.object({ refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/refunds/:refundId',
    sValidator('param', z.object({ refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/refunds/:refundId/cancel',
    sValidator('param', z.object({ refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts',
    sValidator('param', z.object({ refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid',
    sValidator('param', z.object({ refundpartid: z.string(), refundId: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts',
    sValidator('param', z.object({ refundpartid: z.string(), refundId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts/:itempartid',
    sValidator(
      'param',
      z.object({ itempartid: z.string(), refundpartid: z.string(), refundId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/revenue-schedules/:rs-number',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(8)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-events/:event-number',
    sValidator('param', z.object({ 'event-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/charge-revenue-summaries/:crs-number',
    sValidator('param', z.object({ 'crs-number': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(300)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-events/:event-number',
    sValidator('param', z.object({ 'event-number': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(300)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-events/:event-number',
    sValidator('param', z.object({ 'event-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(300)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/product-charges/:charge-key',
    sValidator('param', z.object({ 'charge-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-recognition-rules/subscription-charges/:charge-key',
    sValidator('param', z.object({ 'charge-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    sValidator('param', z.object({ 'cmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    sValidator('param', z.object({ 'cmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id/distribute-revenue-with-date-range',
    sValidator('param', z.object({ 'cmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    sValidator('param', z.object({ 'dmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    sValidator('param', z.object({ 'dmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id/distribute-revenue-with-date-range',
    sValidator('param', z.object({ 'dmi-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    sValidator('param', z.object({ 'invoice-item-adj-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    sValidator('param', z.object({ 'invoice-item-adj-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key/distribute-revenue-with-date-range',
    sValidator('param', z.object({ 'invoice-item-adj-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    sValidator('param', z.object({ 'invoice-item-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    sValidator('param', z.object({ 'invoice-item-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id/distribute-revenue-with-date-range',
    sValidator('param', z.object({ 'invoice-item-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/product-charges/:charge-key/:account-key',
    sValidator('param', z.object({ 'account-key': z.string(), 'charge-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(8)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    sValidator('param', z.object({ 'charge-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(8)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    sValidator('param', z.object({ 'charge-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/revenue-schedules/:rs-number',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/revenue-schedules/:rs-number',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/basic-information',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-across-accounting-periods',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-on-specific-date',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-with-date-range',
    sValidator('param', z.object({ 'rs-number': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/revpro-accounting-codes',
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rsa-signatures/decrypt',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sequence-sets',
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sequence-sets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sequence-sets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sequence-sets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/finance/revenue-automation-start-date',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
        'charge-detail': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/subscriptions/preview',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator('query', z.object({ 'charge-detail': z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/cancel',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/renew',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/resume',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscription-key/suspend',
    sValidator('param', z.object({ 'subscription-key': z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscription-key/versions/:version',
    sValidator('param', z.object({ 'subscription-key': z.string(), version: z.string() })),
    sValidator('query', z.object({ 'charge-detail': z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramp-metrics',
    sValidator('param', z.object({ subscriptionKey: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramps',
    sValidator('param', z.object({ subscriptionKey: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/customFields',
    sValidator('param', z.object({ subscriptionNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/versions/:version/customFields',
    sValidator('param', z.object({ subscriptionNumber: z.string(), version: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxationitems/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxationitems/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxationitems/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/invoices/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/payments/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/usage',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'The usage data to import.\n' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/usage/accounts/:account-key',
    sValidator('param', z.object({ 'account-key': z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(40),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/accept-access',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:username/accessible-entities',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/deny-access',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:username/request-access',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
