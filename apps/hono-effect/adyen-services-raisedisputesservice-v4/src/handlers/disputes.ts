import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  PatchableDisputeRequestSchema,
} from '../components'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          paymentInstrument: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          createdUntil: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/disputes', sValidator('json', Schema.toStandardSchemaV1(DisputeRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/disputes/:disputeId/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ disputeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ disputeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DisputeAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/disputes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchableDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
