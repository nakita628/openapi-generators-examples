import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDtmfToolDTOSchema,
  CreateEndCallToolDTOSchema,
  CreateVoicemailToolDTOSchema,
  CreateFunctionToolDTOSchema,
  CreateTransferCallToolDTOSchema,
  CreateHandoffToolDTOSchema,
  CreateQueryToolDTOSchema,
  CreateGoogleCalendarCreateEventToolDTOSchema,
  CreateGoogleSheetsRowAppendToolDTOSchema,
  CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
  CreateSlackSendMessageToolDTOSchema,
  CreateMcpToolDTOSchema,
  CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
  CreateGoHighLevelCalendarEventCreateToolDTOSchema,
  CreateGoHighLevelContactCreateToolDTOSchema,
  CreateGoHighLevelContactGetToolDTOSchema,
  CreateApiRequestToolDTOSchema,
  CreateCodeToolDTOSchema,
  CreateBashToolDTOSchema,
  CreateComputerToolDTOSchema,
  CreateTextEditorToolDTOSchema,
  CreateSmsToolDTOSchema,
  CreateSipRequestToolDTOSchema,
  UpdateApiRequestToolDTOSchema,
  UpdateCodeToolDTOSchema,
  UpdateDtmfToolDTOSchema,
  UpdateEndCallToolDTOSchema,
  UpdateFunctionToolDTOSchema,
  UpdateKnowledgeBaseToolDTOSchema,
  UpdateHandoffToolDTOSchema,
  UpdateTransferCallToolDTOSchema,
  UpdateBashToolDTOSchema,
  UpdateComputerToolDTOSchema,
  UpdateTextEditorToolDTOSchema,
  UpdateQueryToolDTOSchema,
  UpdateGoogleCalendarCreateEventToolDTOSchema,
  UpdateGoogleSheetsRowAppendToolDTOSchema,
  UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
  UpdateSlackSendMessageToolDTOSchema,
  UpdateSmsToolDTOSchema,
  UpdateMcpToolDTOSchema,
  UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
  UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
  UpdateGoHighLevelContactCreateToolDTOSchema,
  UpdateGoHighLevelContactGetToolDTOSchema,
  UpdateSipRequestToolDTOSchema,
  UpdateVoicemailToolDTOSchema,
} from '../components'

export const toolHandler = new Hono()
  .get(
    '/tool',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tool',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tool/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/tool/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tool/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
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
                                        type(UpdateHandoffToolDTOSchema).and({ type: "'handoff'" }),
                                      ),
                                    ).or(type(UpdateBashToolDTOSchema).and({ type: "'bash'" })),
                                  ).or(
                                    type(UpdateComputerToolDTOSchema).and({ type: "'computer'" }),
                                  ),
                                ).or(
                                  type(UpdateTextEditorToolDTOSchema).and({ type: "'textEditor'" }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
