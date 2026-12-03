import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiRequestToolSchema,
  BashToolSchema,
  CodeToolSchema,
  ComputerToolSchema,
  CreateApiRequestToolDTOSchema,
  CreateBashToolDTOSchema,
  CreateCodeToolDTOSchema,
  CreateComputerToolDTOSchema,
  CreateDtmfToolDTOSchema,
  CreateEndCallToolDTOSchema,
  CreateFunctionToolDTOSchema,
  CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
  CreateGoHighLevelCalendarEventCreateToolDTOSchema,
  CreateGoHighLevelContactCreateToolDTOSchema,
  CreateGoHighLevelContactGetToolDTOSchema,
  CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
  CreateGoogleCalendarCreateEventToolDTOSchema,
  CreateGoogleSheetsRowAppendToolDTOSchema,
  CreateHandoffToolDTOSchema,
  CreateMcpToolDTOSchema,
  CreateQueryToolDTOSchema,
  CreateSipRequestToolDTOSchema,
  CreateSlackSendMessageToolDTOSchema,
  CreateSmsToolDTOSchema,
  CreateTextEditorToolDTOSchema,
  CreateTransferCallToolDTOSchema,
  CreateVoicemailToolDTOSchema,
  DtmfToolSchema,
  EndCallToolSchema,
  FunctionToolSchema,
  GhlToolSchema,
  GoHighLevelCalendarAvailabilityToolSchema,
  GoHighLevelCalendarEventCreateToolSchema,
  GoHighLevelContactCreateToolSchema,
  GoHighLevelContactGetToolSchema,
  GoogleCalendarCheckAvailabilityToolSchema,
  GoogleCalendarCreateEventToolSchema,
  GoogleSheetsRowAppendToolSchema,
  HandoffToolSchema,
  KnowledgeBaseToolSchema,
  McpToolSchema,
  QueryToolSchema,
  SipRequestToolSchema,
  SlackSendMessageToolSchema,
  SmsToolSchema,
  TextEditorToolSchema,
  TransferCallToolSchema,
  UpdateApiRequestToolDTOSchema,
  UpdateBashToolDTOSchema,
  UpdateCodeToolDTOSchema,
  UpdateComputerToolDTOSchema,
  UpdateDtmfToolDTOSchema,
  UpdateEndCallToolDTOSchema,
  UpdateFunctionToolDTOSchema,
  UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
  UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
  UpdateGoHighLevelContactCreateToolDTOSchema,
  UpdateGoHighLevelContactGetToolDTOSchema,
  UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
  UpdateGoogleCalendarCreateEventToolDTOSchema,
  UpdateGoogleSheetsRowAppendToolDTOSchema,
  UpdateHandoffToolDTOSchema,
  UpdateKnowledgeBaseToolDTOSchema,
  UpdateMcpToolDTOSchema,
  UpdateQueryToolDTOSchema,
  UpdateSipRequestToolDTOSchema,
  UpdateSlackSendMessageToolDTOSchema,
  UpdateSmsToolDTOSchema,
  UpdateTextEditorToolDTOSchema,
  UpdateTransferCallToolDTOSchema,
  UpdateVoicemailToolDTOSchema,
  VoicemailToolSchema,
} from '../components'

const t = initTRPC.create()

export const toolRouter = t.router({
  getTool: t.procedure
    .input(
      type({
        'limit?': 'number >= 0 & number <= 1000',
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(ApiRequestToolSchema).and({
                                                          type: "'apiRequest'",
                                                        }),
                                                      ).or(
                                                        type(CodeToolSchema).and({
                                                          type: "'code'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                    ),
                                                  ).or(
                                                    type(EndCallToolSchema).and({
                                                      type: "'endCall'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(FunctionToolSchema).and({
                                                    type: "'function'",
                                                  }),
                                                ),
                                              ).or(
                                                type(KnowledgeBaseToolSchema).and({
                                                  type: "'knowledgeBase'",
                                                }),
                                              ),
                                            ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                          ).or(
                                            type(TransferCallToolSchema).and({
                                              type: "'transferCall'",
                                            }),
                                          ),
                                        ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                      ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                    ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                  ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                                ).or(type(QueryToolSchema).and({ type: "'query'" })),
                              ).or(
                                type(GoogleCalendarCreateEventToolSchema).and({
                                  type: "'google.calendar.event.create'",
                                }),
                              ),
                            ).or(
                              type(GoogleSheetsRowAppendToolSchema).and({
                                type: "'google.sheets.row.append'",
                              }),
                            ),
                          ).or(
                            type(GoogleCalendarCheckAvailabilityToolSchema).and({
                              type: "'google.calendar.availability.check'",
                            }),
                          ),
                        ).or(
                          type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" }),
                        ),
                      ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                    ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                  ).or(
                    type(GoHighLevelCalendarAvailabilityToolSchema).and({
                      type: "'gohighlevel.calendar.availability.check'",
                    }),
                  ),
                ).or(
                  type(GoHighLevelCalendarEventCreateToolSchema).and({
                    type: "'gohighlevel.calendar.event.create'",
                  }),
                ),
              ).or(
                type(GoHighLevelContactCreateToolSchema).and({
                  type: "'gohighlevel.contact.create'",
                }),
              ),
            ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
          ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
        ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTool: t.procedure
    .input(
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
                                              type(
                                                type(
                                                  type(CreateApiRequestToolDTOSchema).and({
                                                    type: "'apiRequest'",
                                                  }),
                                                ).or(
                                                  type(CreateCodeToolDTOSchema).and({
                                                    type: "'CreateCodeToolDTO'",
                                                  }),
                                                ),
                                              ).or(
                                                type(CreateDtmfToolDTOSchema).and({
                                                  type: "'dtmf'",
                                                }),
                                              ),
                                            ).or(
                                              type(CreateEndCallToolDTOSchema).and({
                                                type: "'endCall'",
                                              }),
                                            ),
                                          ).or(
                                            type(CreateFunctionToolDTOSchema).and({
                                              type: "'function'",
                                            }),
                                          ),
                                        ).or(
                                          type(CreateTransferCallToolDTOSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(
                                        type(CreateHandoffToolDTOSchema).and({ type: "'handoff'" }),
                                      ),
                                    ).or(type(CreateBashToolDTOSchema).and({ type: "'bash'" })),
                                  ).or(
                                    type(CreateComputerToolDTOSchema).and({ type: "'computer'" }),
                                  ),
                                ).or(
                                  type(CreateTextEditorToolDTOSchema).and({ type: "'textEditor'" }),
                                ),
                              ).or(type(CreateQueryToolDTOSchema).and({ type: "'query'" })),
                            ).or(
                              type(CreateGoogleCalendarCreateEventToolDTOSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(CreateGoogleSheetsRowAppendToolDTOSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(CreateGoogleCalendarCheckAvailabilityToolDTOSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(
                        type(CreateSlackSendMessageToolDTOSchema).and({
                          type: "'slack.message.send'",
                        }),
                      ),
                    ).or(type(CreateSmsToolDTOSchema).and({ type: "'sms'" })),
                  ).or(type(CreateMcpToolDTOSchema).and({ type: "'mcp'" })),
                ).or(
                  type(CreateGoHighLevelCalendarAvailabilityToolDTOSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(CreateGoHighLevelCalendarEventCreateToolDTOSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(CreateGoHighLevelContactCreateToolDTOSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(
            type(CreateGoHighLevelContactGetToolDTOSchema).and({
              type: "'gohighlevel.contact.get'",
            }),
          ),
        ).or(type(CreateSipRequestToolDTOSchema).and({ type: "'sipRequest'" })),
      ).or(type(CreateVoicemailToolDTOSchema).and({ type: "'voicemail'" })),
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
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolId: t.procedure
    .input(type({ id: 'string.uuid' }))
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
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolId: t.procedure
    .input(type({ id: 'string.uuid' }))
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
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchToolId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        body: type(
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
                                                  type(
                                                    type(
                                                      type(UpdateApiRequestToolDTOSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(UpdateCodeToolDTOSchema).and({
                                                        type: "'UpdateCodeToolDTO'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(UpdateDtmfToolDTOSchema).and({
                                                      type: "'dtmf'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(UpdateEndCallToolDTOSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(UpdateFunctionToolDTOSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(UpdateKnowledgeBaseToolDTOSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(
                                            type(UpdateTransferCallToolDTOSchema).and({
                                              type: "'transferCall'",
                                            }),
                                          ),
                                        ).or(
                                          type(UpdateHandoffToolDTOSchema).and({
                                            type: "'handoff'",
                                          }),
                                        ),
                                      ).or(type(UpdateBashToolDTOSchema).and({ type: "'bash'" })),
                                    ).or(
                                      type(UpdateComputerToolDTOSchema).and({ type: "'computer'" }),
                                    ),
                                  ).or(
                                    type(UpdateTextEditorToolDTOSchema).and({
                                      type: "'textEditor'",
                                    }),
                                  ),
                                ).or(type(UpdateQueryToolDTOSchema).and({ type: "'query'" })),
                              ).or(
                                type(UpdateGoogleCalendarCreateEventToolDTOSchema).and({
                                  type: "'google.calendar.event.create'",
                                }),
                              ),
                            ).or(
                              type(UpdateGoogleSheetsRowAppendToolDTOSchema).and({
                                type: "'google.sheets.row.append'",
                              }),
                            ),
                          ).or(
                            type(UpdateGoogleCalendarCheckAvailabilityToolDTOSchema).and({
                              type: "'google.calendar.availability.check'",
                            }),
                          ),
                        ).or(
                          type(UpdateSlackSendMessageToolDTOSchema).and({
                            type: "'slack.message.send'",
                          }),
                        ),
                      ).or(type(UpdateSmsToolDTOSchema).and({ type: "'sms'" })),
                    ).or(type(UpdateMcpToolDTOSchema).and({ type: "'mcp'" })),
                  ).or(
                    type(UpdateGoHighLevelCalendarAvailabilityToolDTOSchema).and({
                      type: "'gohighlevel.calendar.availability.check'",
                    }),
                  ),
                ).or(
                  type(UpdateGoHighLevelCalendarEventCreateToolDTOSchema).and({
                    type: "'gohighlevel.calendar.event.create'",
                  }),
                ),
              ).or(
                type(UpdateGoHighLevelContactCreateToolDTOSchema).and({
                  type: "'gohighlevel.contact.create'",
                }),
              ),
            ).or(
              type(UpdateGoHighLevelContactGetToolDTOSchema).and({
                type: "'gohighlevel.contact.get'",
              }),
            ),
          ).or(type(UpdateSipRequestToolDTOSchema).and({ type: "'sipRequest'" })),
        ).or(type(UpdateVoicemailToolDTOSchema).and({ type: "'voicemail'" })),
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
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
