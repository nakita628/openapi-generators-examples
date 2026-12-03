import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        account_id: z.string().length(8),
        status: z.string(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    sValidator(
      'json',
      z.xor([
        z.intersection(SMSSchema, z.object({ product: z.literal('SMS') })),
        z.intersection(VOICECALLSchema, z.object({ product: z.literal('VOICE-CALL') })),
        z.intersection(INAPPVOICESchema, z.object({ product: z.literal('IN-APP-VOICE') })),
        z.intersection(WEBSOCKETCALLSchema, z.object({ product: z.literal('WEBSOCKET-CALL') })),
        z.intersection(VERIFYAPISchema, z.object({ product: z.literal('VERIFY-API') })),
        z.intersection(NUMBERINSIGHTSchema, z.object({ product: z.literal('NUMBER-INSIGHT') })),
        z.intersection(MESSAGESSchema, z.object({ product: z.literal('MESSAGES') })),
        z.intersection(CONVERSATIONSSchema, z.object({ product: z.literal('CONVERSATIONS') })),
        z.intersection(ASRSchema, z.object({ product: z.literal('ASR') })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/records',
    sValidator(
      'query',
      z.object({
        account_id: z.string().length(8),
        product: z.enum([
          'SMS',
          'VOICE-CALL',
          'VOICE-FAILED',
          'IN-APP-VOICE',
          'WEBSOCKET-CALL',
          'VERIFY-API',
          'NUMBER-INSIGHT',
          'MESSAGES',
          'ASR',
          'CONVERSATIONS',
          'REPORTS-USAGE',
        ]),
        direction: z.enum(['inbound', 'outbound']).exactOptional(),
        id: z.string().exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        include_message: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        show_concatenated: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        status: z
          .enum([
            'delivered',
            'expired',
            'failed',
            'rejected',
            'accepted',
            'buffered',
            'unknown',
            'deleted',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:report_id',
    sValidator(
      'param',
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/reports/:report_id',
    sValidator(
      'param',
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
