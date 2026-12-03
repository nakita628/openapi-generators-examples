import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        status: 'string',
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(SMSSchema).and({ product: "'SMS'" })).or(
                      type(VOICECALLSchema).and({ product: "'VOICE-CALL'" }),
                    ),
                  ).or(type(INAPPVOICESchema).and({ product: "'IN-APP-VOICE'" })),
                ).or(type(WEBSOCKETCALLSchema).and({ product: "'WEBSOCKET-CALL'" })),
              ).or(type(VERIFYAPISchema).and({ product: "'VERIFY-API'" })),
            ).or(type(NUMBERINSIGHTSchema).and({ product: "'NUMBER-INSIGHT'" })),
          ).or(type(MESSAGESSchema).and({ product: "'MESSAGES'" })),
        ).or(type(CONVERSATIONSSchema).and({ product: "'CONVERSATIONS'" })),
      ).or(type(ASRSchema).and({ product: "'ASR'" })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/records',
    sValidator(
      'query',
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        product:
          "'SMS' | 'VOICE-CALL' | 'VOICE-FAILED' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'ASR' | 'CONVERSATIONS' | 'REPORTS-USAGE'",
        'direction?': "'inbound' | 'outbound'",
        'id?': 'string',
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'show_concatenated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'status?':
          "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown' | 'deleted'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/reports/:report_id', sValidator('param', type({ report_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/reports/:report_id', sValidator('param', type({ report_id: 'string' })), (c) => { throw new Error('Not implemented') })
