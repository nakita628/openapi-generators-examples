import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DTMFRequestSchema,
  StartStreamRequestSchema,
  StartTalkRequestSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
} from '../components'

export const uuidHandler = new Hono()
  .get(
    '/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          UpdateCallRequestTransferNccoSchema,
          UpdateCallRequestTransferAnswerUrlSchema,
          UpdateCallRequestHangupSchema,
          UpdateCallRequestMuteSchema,
          UpdateCallRequestUnmuteSchema,
          UpdateCallRequestEarmuffSchema,
          UpdateCallRequestUnearmuffSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/dtmf',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DTMFRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StartStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/stream',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/talk',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StartTalkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:uuid/talk',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
