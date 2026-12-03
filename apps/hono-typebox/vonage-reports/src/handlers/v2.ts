import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ASRSchema,
  CONVERSATIONSSchema,
  INAPPVOICESchema,
  MESSAGESSchema,
  NUMBERINSIGHTSchema,
  SMSSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  WEBSOCKETCALLSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/reports',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.String({ minLength: 8, maxLength: 8 }),
        status: Type.String(),
        date_from: Type.Optional(Type.String({ format: 'date' })),
        date_to: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([SMSSchema, Type.Object({ product: Type.Literal('SMS') })]),
        Type.Intersect([VOICECALLSchema, Type.Object({ product: Type.Literal('VOICE-CALL') })]),
        Type.Intersect([INAPPVOICESchema, Type.Object({ product: Type.Literal('IN-APP-VOICE') })]),
        Type.Intersect([
          WEBSOCKETCALLSchema,
          Type.Object({ product: Type.Literal('WEBSOCKET-CALL') }),
        ]),
        Type.Intersect([VERIFYAPISchema, Type.Object({ product: Type.Literal('VERIFY-API') })]),
        Type.Intersect([
          NUMBERINSIGHTSchema,
          Type.Object({ product: Type.Literal('NUMBER-INSIGHT') }),
        ]),
        Type.Intersect([MESSAGESSchema, Type.Object({ product: Type.Literal('MESSAGES') })]),
        Type.Intersect([
          CONVERSATIONSSchema,
          Type.Object({ product: Type.Literal('CONVERSATIONS') }),
        ]),
        Type.Intersect([ASRSchema, Type.Object({ product: Type.Literal('ASR') })]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/records',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.String({ minLength: 8, maxLength: 8 }),
        product: Type.Union([
          Type.Literal('SMS'),
          Type.Literal('VOICE-CALL'),
          Type.Literal('VOICE-FAILED'),
          Type.Literal('IN-APP-VOICE'),
          Type.Literal('WEBSOCKET-CALL'),
          Type.Literal('VERIFY-API'),
          Type.Literal('NUMBER-INSIGHT'),
          Type.Literal('MESSAGES'),
          Type.Literal('ASR'),
          Type.Literal('CONVERSATIONS'),
          Type.Literal('REPORTS-USAGE'),
        ]),
        direction: Type.Optional(Type.Union([Type.Literal('inbound'), Type.Literal('outbound')])),
        id: Type.Optional(Type.String()),
        date_start: Type.Optional(Type.String({ format: 'date' })),
        date_end: Type.Optional(Type.String({ format: 'date' })),
        include_message: Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
        ),
        show_concatenated: Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('delivered'),
            Type.Literal('expired'),
            Type.Literal('failed'),
            Type.Literal('rejected'),
            Type.Literal('accepted'),
            Type.Literal('buffered'),
            Type.Literal('unknown'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:report_id',
    tbValidator(
      'param',
      Type.Object({
        report_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/reports/:report_id',
    tbValidator(
      'param',
      Type.Object({
        report_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
