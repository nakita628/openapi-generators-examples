import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ASRSchema,
  AsrResponseCreateReportSchema,
  AsrResponseGetReportSchema,
  CONVERSATIONSSchema,
  ConversationsResponseCreateReportSchema,
  ConversationsResponseGetReportSchema,
  CsvAsrSchema,
  CsvConversationsSchema,
  CsvInAppVoiceSchema,
  CsvMessagesInboundSchema,
  CsvMessagesOutboundSchema,
  CsvNiSchema,
  CsvVerifySchema,
  CsvVoiceSchema,
  CsvWebsocketsSchema,
  DirectionSchema,
  INAPPVOICESchema,
  InAppVoiceResponseCreateReportSchema,
  InAppVoiceResponseGetReportSchema,
  JsonSmsInboundWithBodySchema,
  JsonSmsOutboundWithBodySchema,
  MESSAGESSchema,
  MessagesResponseCreateReportSchema,
  MessagesResponseGetReportSchema,
  NUMBERINSIGHTSchema,
  NumberInsightResponseCreateReportSchema,
  NumberInsightResponseGetReportSchema,
  ProductAsrSchema,
  ProductConversationsSchema,
  ProductInAppVoiceSchema,
  ProductMessagesSchema,
  ProductNiSchema,
  ProductSmsSchema,
  ProductVerifySchema,
  ProductVoiceSchema,
  ProductWebsocketSchema,
  ReportResponseTopLevelSchema,
  SMSSchema,
  SmsResponseCreateReportSchema,
  SmsResponseGetReportSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  VerifyApiResponseCreateReportSchema,
  VerifyApiResponseGetReportSchema,
  VoiceCallResponseCreateReportSchema,
  VoiceCallResponseGetReportSchema,
  WEBSOCKETCALLSchema,
  WebsocketCallResponseCreateReportSchema,
  WebsocketCallResponseGetReportSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Reports: t.procedure
    .input(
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
    )
    .output(
      type({
        'items_count?': type('number.integer').describe('The number of reports in the list.'),
        'reports?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema),
                      ).or(InAppVoiceResponseGetReportSchema),
                    ).or(WebsocketCallResponseGetReportSchema),
                  ).or(VerifyApiResponseGetReportSchema),
                ).or(NumberInsightResponseGetReportSchema),
              ).or(MessagesResponseGetReportSchema),
            ).or(ConversationsResponseGetReportSchema),
          ).or(AsrResponseGetReportSchema),
        )
          .array()
          .describe('The list of reports.'),
        'self_link?': type('string.url').describe('URI of this search.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Reports: t.procedure
    .input(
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
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(SmsResponseCreateReportSchema).or(VoiceCallResponseCreateReportSchema),
                  ).or(InAppVoiceResponseCreateReportSchema),
                ).or(WebsocketCallResponseCreateReportSchema),
              ).or(VerifyApiResponseCreateReportSchema),
            ).or(NumberInsightResponseCreateReportSchema),
          ).or(MessagesResponseCreateReportSchema),
        ).or(ConversationsResponseCreateReportSchema),
      ).or(AsrResponseCreateReportSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReportsRecords: t.procedure
    .input(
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
        'include_message?': 'true | false',
        'show_concatenated?': 'true | false',
        'status?':
          "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown' | 'deleted'",
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsOutboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Outbound)'),
                          ),
                        ).or(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsInboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Inbound)'),
                          ),
                        ),
                      ).or(
                        type(ReportResponseTopLevelSchema).and(
                          type({
                            'direction?': DirectionSchema,
                            'items_count?': type('number.integer').describe(
                              'The number of returned records',
                            ),
                            'product?': ProductVoiceSchema,
                            'records?': type(CsvVoiceSchema)
                              .array()
                              .describe('Records in JSON format'),
                          }).describe('Voice Call'),
                        ),
                      ),
                    ).or(
                      type(ReportResponseTopLevelSchema).and(
                        type({
                          'items_count?': type('number.integer').describe(
                            'The number of returned records',
                          ),
                          'product?': ProductInAppVoiceSchema,
                          'records?': type(CsvInAppVoiceSchema)
                            .array()
                            .describe('Records in JSON format'),
                        }).describe('In App Voice'),
                      ),
                    ),
                  ).or(
                    type(ReportResponseTopLevelSchema).and(
                      type({
                        'items_count?': type('number.integer').describe(
                          'The number of returned records',
                        ),
                        'product?': ProductWebsocketSchema,
                        'records?': type(CsvWebsocketsSchema)
                          .array()
                          .describe('Records in JSON format'),
                      }).describe('WebSocket Call'),
                    ),
                  ),
                ).or(
                  type(ReportResponseTopLevelSchema).and(
                    type({
                      'items_count?': type('number.integer').describe(
                        'The number of returned records',
                      ),
                      'product?': ProductVerifySchema,
                      'records?': type(CsvVerifySchema).array().describe('Records in JSON format'),
                    }).describe('Verify'),
                  ),
                ),
              ).or(
                type(ReportResponseTopLevelSchema).and(
                  type({
                    'items_count?': type('number.integer').describe(
                      'The number of returned records',
                    ),
                    'product?': ProductNiSchema,
                    'records?': type(CsvNiSchema).array().describe('Records in JSON format'),
                  }).describe('Number Insight'),
                ),
              ),
            ).or(
              type(ReportResponseTopLevelSchema).and(
                type({
                  'direction?': type("'inbound' | 'outbound'").describe(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  'include_message?': type('boolean').describe(
                    'Include the text of messages in the report.',
                  ),
                  'items_count?': type('number.integer').describe('The number of returned records'),
                  'product?': ProductMessagesSchema,
                  'records?': type(CsvMessagesOutboundSchema)
                    .array()
                    .describe('Records in JSON format'),
                  'show_concatenated?': type('boolean').describe(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                }).describe('Messages (Outbound)'),
              ),
            ),
          ).or(
            type(ReportResponseTopLevelSchema).and(
              type({
                'direction?': type("'inbound' | 'outbound'").describe(
                  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                ),
                'include_message?': type('boolean').describe(
                  'Include the text of messages in the report.',
                ),
                'items_count?': type('number.integer').describe('The number of returned records'),
                'product?': ProductMessagesSchema,
                'records?': type(CsvMessagesInboundSchema)
                  .array()
                  .describe('Records in JSON format'),
                'show_concatenated?': type('boolean').describe(
                  'Indicates whether the SMS was split up into multiple parts (due to its length).',
                ),
              }).describe('Messages (Inbound)'),
            ),
          ),
        ).or(
          type(ReportResponseTopLevelSchema).and(
            type({
              'items_count?': type('number.integer').describe('The number of returned records'),
              'product?': ProductAsrSchema,
              'records?': type(CsvAsrSchema).array().describe('Records in JSON format'),
            }).describe('ASR'),
          ),
        ),
      ).or(
        type(ReportResponseTopLevelSchema).and(
          type({
            'items_count?': type('number.integer').describe('The number of returned records'),
            'product?': ProductConversationsSchema,
            'records?': type(CsvConversationsSchema).array().describe('Records in JSON format'),
          }).describe('Conversations'),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReportsReportId: t.procedure
    .input(type({ report_id: 'string' }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                    InAppVoiceResponseGetReportSchema,
                  ),
                ).or(WebsocketCallResponseGetReportSchema),
              ).or(VerifyApiResponseGetReportSchema),
            ).or(NumberInsightResponseGetReportSchema),
          ).or(MessagesResponseGetReportSchema),
        ).or(ConversationsResponseGetReportSchema),
      ).or(AsrResponseGetReportSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ReportsReportId: t.procedure
    .input(type({ report_id: 'string' }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                    InAppVoiceResponseGetReportSchema,
                  ),
                ).or(WebsocketCallResponseGetReportSchema),
              ).or(VerifyApiResponseGetReportSchema),
            ).or(NumberInsightResponseGetReportSchema),
          ).or(MessagesResponseGetReportSchema),
        ).or(ConversationsResponseGetReportSchema),
      ).or(AsrResponseGetReportSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
