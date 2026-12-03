import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  ApiRequestToolSchema,
  CodeToolSchema,
  DtmfToolSchema,
  EndCallToolSchema,
  FunctionToolSchema,
  KnowledgeBaseToolSchema,
  GhlToolSchema,
  TransferCallToolSchema,
  HandoffToolSchema,
  BashToolSchema,
  ComputerToolSchema,
  TextEditorToolSchema,
  QueryToolSchema,
  GoogleCalendarCreateEventToolSchema,
  GoogleSheetsRowAppendToolSchema,
  GoogleCalendarCheckAvailabilityToolSchema,
  SlackSendMessageToolSchema,
  SmsToolSchema,
  McpToolSchema,
  GoHighLevelCalendarAvailabilityToolSchema,
  GoHighLevelCalendarEventCreateToolSchema,
  GoHighLevelContactCreateToolSchema,
  GoHighLevelContactGetToolSchema,
  SipRequestToolSchema,
  VoicemailToolSchema,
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
  ToolPinnedConflictResponseDTOSchema,
  ToolWriteConflictResponseDTOSchema,
} from '../components'

export const toolHandler = new Hono()
  .get(
    '/tool',
    describeRoute({
      operationId: 'ToolController_findAll',
      summary: 'List Tools',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.xor([
                    z.intersection(
                      ApiRequestToolSchema,
                      z.object({ type: z.literal('apiRequest') }),
                    ),
                    z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
                    z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
                    z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
                    z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
                    z.intersection(
                      KnowledgeBaseToolSchema,
                      z.object({ type: z.literal('knowledgeBase') }),
                    ),
                    z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
                    z.intersection(
                      TransferCallToolSchema,
                      z.object({ type: z.literal('transferCall') }),
                    ),
                    z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
                    z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
                    z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
                    z.intersection(
                      TextEditorToolSchema,
                      z.object({ type: z.literal('textEditor') }),
                    ),
                    z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
                    z.intersection(
                      GoogleCalendarCreateEventToolSchema,
                      z.object({ type: z.literal('google.calendar.event.create') }),
                    ),
                    z.intersection(
                      GoogleSheetsRowAppendToolSchema,
                      z.object({ type: z.literal('google.sheets.row.append') }),
                    ),
                    z.intersection(
                      GoogleCalendarCheckAvailabilityToolSchema,
                      z.object({ type: z.literal('google.calendar.availability.check') }),
                    ),
                    z.intersection(
                      SlackSendMessageToolSchema,
                      z.object({ type: z.literal('slack.message.send') }),
                    ),
                    z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
                    z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
                    z.intersection(
                      GoHighLevelCalendarAvailabilityToolSchema,
                      z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
                    ),
                    z.intersection(
                      GoHighLevelCalendarEventCreateToolSchema,
                      z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
                    ),
                    z.intersection(
                      GoHighLevelContactCreateToolSchema,
                      z.object({ type: z.literal('gohighlevel.contact.create') }),
                    ),
                    z.intersection(
                      GoHighLevelContactGetToolSchema,
                      z.object({ type: z.literal('gohighlevel.contact.get') }),
                    ),
                    z.intersection(
                      SipRequestToolSchema,
                      z.object({ type: z.literal('sipRequest') }),
                    ),
                    z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Tools'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tool',
    describeRoute({
      operationId: 'ToolController_create',
      summary: 'Create Tool',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
                  z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
                  z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
                  z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
                  z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
                  z.intersection(
                    KnowledgeBaseToolSchema,
                    z.object({ type: z.literal('knowledgeBase') }),
                  ),
                  z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
                  z.intersection(
                    TransferCallToolSchema,
                    z.object({ type: z.literal('transferCall') }),
                  ),
                  z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
                  z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
                  z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
                  z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
                  z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
                  z.intersection(
                    GoogleCalendarCreateEventToolSchema,
                    z.object({ type: z.literal('google.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoogleSheetsRowAppendToolSchema,
                    z.object({ type: z.literal('google.sheets.row.append') }),
                  ),
                  z.intersection(
                    GoogleCalendarCheckAvailabilityToolSchema,
                    z.object({ type: z.literal('google.calendar.availability.check') }),
                  ),
                  z.intersection(
                    SlackSendMessageToolSchema,
                    z.object({ type: z.literal('slack.message.send') }),
                  ),
                  z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
                  z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
                  z.intersection(
                    GoHighLevelCalendarAvailabilityToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
                  ),
                  z.intersection(
                    GoHighLevelCalendarEventCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactGetToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.get') }),
                  ),
                  z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
                  z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Tools'],
      security: [{ bearer: [] }],
    }),
    validator(
      'json',
      z.xor([
        z.intersection(CreateApiRequestToolDTOSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CreateCodeToolDTOSchema, z.object({ type: z.literal('CreateCodeToolDTO') })),
        z.intersection(CreateDtmfToolDTOSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(CreateEndCallToolDTOSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(CreateFunctionToolDTOSchema, z.object({ type: z.literal('function') })),
        z.intersection(
          CreateTransferCallToolDTOSchema,
          z.object({ type: z.literal('transferCall') }),
        ),
        z.intersection(CreateHandoffToolDTOSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(CreateBashToolDTOSchema, z.object({ type: z.literal('bash') })),
        z.intersection(CreateComputerToolDTOSchema, z.object({ type: z.literal('computer') })),
        z.intersection(CreateTextEditorToolDTOSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(CreateQueryToolDTOSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          CreateGoogleCalendarCreateEventToolDTOSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          CreateGoogleSheetsRowAppendToolDTOSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          CreateSlackSendMessageToolDTOSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(CreateSmsToolDTOSchema, z.object({ type: z.literal('sms') })),
        z.intersection(CreateMcpToolDTOSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          CreateGoHighLevelCalendarEventCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          CreateGoHighLevelContactCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          CreateGoHighLevelContactGetToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(CreateSipRequestToolDTOSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(CreateVoicemailToolDTOSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tool/:id',
    describeRoute({
      operationId: 'ToolController_findOne',
      summary: 'Get Tool',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
                  z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
                  z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
                  z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
                  z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
                  z.intersection(
                    KnowledgeBaseToolSchema,
                    z.object({ type: z.literal('knowledgeBase') }),
                  ),
                  z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
                  z.intersection(
                    TransferCallToolSchema,
                    z.object({ type: z.literal('transferCall') }),
                  ),
                  z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
                  z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
                  z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
                  z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
                  z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
                  z.intersection(
                    GoogleCalendarCreateEventToolSchema,
                    z.object({ type: z.literal('google.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoogleSheetsRowAppendToolSchema,
                    z.object({ type: z.literal('google.sheets.row.append') }),
                  ),
                  z.intersection(
                    GoogleCalendarCheckAvailabilityToolSchema,
                    z.object({ type: z.literal('google.calendar.availability.check') }),
                  ),
                  z.intersection(
                    SlackSendMessageToolSchema,
                    z.object({ type: z.literal('slack.message.send') }),
                  ),
                  z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
                  z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
                  z.intersection(
                    GoHighLevelCalendarAvailabilityToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
                  ),
                  z.intersection(
                    GoHighLevelCalendarEventCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactGetToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.get') }),
                  ),
                  z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
                  z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Tools'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tool/:id',
    describeRoute({
      operationId: 'ToolController_remove',
      summary: 'Delete Tool',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
                  z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
                  z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
                  z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
                  z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
                  z.intersection(
                    KnowledgeBaseToolSchema,
                    z.object({ type: z.literal('knowledgeBase') }),
                  ),
                  z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
                  z.intersection(
                    TransferCallToolSchema,
                    z.object({ type: z.literal('transferCall') }),
                  ),
                  z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
                  z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
                  z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
                  z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
                  z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
                  z.intersection(
                    GoogleCalendarCreateEventToolSchema,
                    z.object({ type: z.literal('google.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoogleSheetsRowAppendToolSchema,
                    z.object({ type: z.literal('google.sheets.row.append') }),
                  ),
                  z.intersection(
                    GoogleCalendarCheckAvailabilityToolSchema,
                    z.object({ type: z.literal('google.calendar.availability.check') }),
                  ),
                  z.intersection(
                    SlackSendMessageToolSchema,
                    z.object({ type: z.literal('slack.message.send') }),
                  ),
                  z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
                  z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
                  z.intersection(
                    GoHighLevelCalendarAvailabilityToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
                  ),
                  z.intersection(
                    GoHighLevelCalendarEventCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactGetToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.get') }),
                  ),
                  z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
                  z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
                ]),
              ),
            },
          },
        },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(
                    ToolPinnedConflictResponseDTOSchema,
                    z.object({ error: z.literal('tool_pinned') }),
                  ),
                  z.intersection(
                    ToolWriteConflictResponseDTOSchema,
                    z.object({ error: z.literal('tool_write_conflict') }),
                  ),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Tools'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tool/:id',
    describeRoute({
      operationId: 'ToolController_update',
      summary: 'Update Tool',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
                  z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
                  z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
                  z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
                  z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
                  z.intersection(
                    KnowledgeBaseToolSchema,
                    z.object({ type: z.literal('knowledgeBase') }),
                  ),
                  z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
                  z.intersection(
                    TransferCallToolSchema,
                    z.object({ type: z.literal('transferCall') }),
                  ),
                  z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
                  z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
                  z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
                  z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
                  z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
                  z.intersection(
                    GoogleCalendarCreateEventToolSchema,
                    z.object({ type: z.literal('google.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoogleSheetsRowAppendToolSchema,
                    z.object({ type: z.literal('google.sheets.row.append') }),
                  ),
                  z.intersection(
                    GoogleCalendarCheckAvailabilityToolSchema,
                    z.object({ type: z.literal('google.calendar.availability.check') }),
                  ),
                  z.intersection(
                    SlackSendMessageToolSchema,
                    z.object({ type: z.literal('slack.message.send') }),
                  ),
                  z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
                  z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
                  z.intersection(
                    GoHighLevelCalendarAvailabilityToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
                  ),
                  z.intersection(
                    GoHighLevelCalendarEventCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactCreateToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.create') }),
                  ),
                  z.intersection(
                    GoHighLevelContactGetToolSchema,
                    z.object({ type: z.literal('gohighlevel.contact.get') }),
                  ),
                  z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
                  z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
                ]),
              ),
            },
          },
        },
        '409': {
          description: '',
          content: { 'application/json': { schema: resolver(ToolWriteConflictResponseDTOSchema) } },
        },
      },
      tags: ['Tools'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.xor([
        z.intersection(UpdateApiRequestToolDTOSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(UpdateCodeToolDTOSchema, z.object({ type: z.literal('UpdateCodeToolDTO') })),
        z.intersection(UpdateDtmfToolDTOSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(UpdateEndCallToolDTOSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(UpdateFunctionToolDTOSchema, z.object({ type: z.literal('function') })),
        z.intersection(
          UpdateKnowledgeBaseToolDTOSchema,
          z.object({ type: z.literal('knowledgeBase') }),
        ),
        z.intersection(
          UpdateTransferCallToolDTOSchema,
          z.object({ type: z.literal('transferCall') }),
        ),
        z.intersection(UpdateHandoffToolDTOSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(UpdateBashToolDTOSchema, z.object({ type: z.literal('bash') })),
        z.intersection(UpdateComputerToolDTOSchema, z.object({ type: z.literal('computer') })),
        z.intersection(UpdateTextEditorToolDTOSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(UpdateQueryToolDTOSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          UpdateGoogleCalendarCreateEventToolDTOSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          UpdateGoogleSheetsRowAppendToolDTOSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          UpdateSlackSendMessageToolDTOSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(UpdateSmsToolDTOSchema, z.object({ type: z.literal('sms') })),
        z.intersection(UpdateMcpToolDTOSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          UpdateGoHighLevelContactCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          UpdateGoHighLevelContactGetToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(UpdateSipRequestToolDTOSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(UpdateVoicemailToolDTOSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
