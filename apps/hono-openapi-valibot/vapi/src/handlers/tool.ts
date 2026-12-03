import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.array(
                  v.union([
                    v.intersect([
                      ApiRequestToolSchema,
                      v.object({ type: v.literal('apiRequest') }),
                    ]),
                    v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
                    v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
                    v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
                    v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                    v.intersect([
                      KnowledgeBaseToolSchema,
                      v.object({ type: v.literal('knowledgeBase') }),
                    ]),
                    v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
                    v.intersect([
                      TransferCallToolSchema,
                      v.object({ type: v.literal('transferCall') }),
                    ]),
                    v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
                    v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
                    v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
                    v.intersect([
                      TextEditorToolSchema,
                      v.object({ type: v.literal('textEditor') }),
                    ]),
                    v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
                    v.intersect([
                      GoogleCalendarCreateEventToolSchema,
                      v.object({ type: v.literal('google.calendar.event.create') }),
                    ]),
                    v.intersect([
                      GoogleSheetsRowAppendToolSchema,
                      v.object({ type: v.literal('google.sheets.row.append') }),
                    ]),
                    v.intersect([
                      GoogleCalendarCheckAvailabilityToolSchema,
                      v.object({ type: v.literal('google.calendar.availability.check') }),
                    ]),
                    v.intersect([
                      SlackSendMessageToolSchema,
                      v.object({ type: v.literal('slack.message.send') }),
                    ]),
                    v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
                    v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
                    v.intersect([
                      GoHighLevelCalendarAvailabilityToolSchema,
                      v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
                    ]),
                    v.intersect([
                      GoHighLevelCalendarEventCreateToolSchema,
                      v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
                    ]),
                    v.intersect([
                      GoHighLevelContactCreateToolSchema,
                      v.object({ type: v.literal('gohighlevel.contact.create') }),
                    ]),
                    v.intersect([
                      GoHighLevelContactGetToolSchema,
                      v.object({ type: v.literal('gohighlevel.contact.get') }),
                    ]),
                    v.intersect([
                      SipRequestToolSchema,
                      v.object({ type: v.literal('sipRequest') }),
                    ]),
                    v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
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
                v.union([
                  v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
                  v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
                  v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
                  v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
                  v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                  v.intersect([
                    KnowledgeBaseToolSchema,
                    v.object({ type: v.literal('knowledgeBase') }),
                  ]),
                  v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
                  v.intersect([
                    TransferCallToolSchema,
                    v.object({ type: v.literal('transferCall') }),
                  ]),
                  v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
                  v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
                  v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
                  v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
                  v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
                  v.intersect([
                    GoogleCalendarCreateEventToolSchema,
                    v.object({ type: v.literal('google.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoogleSheetsRowAppendToolSchema,
                    v.object({ type: v.literal('google.sheets.row.append') }),
                  ]),
                  v.intersect([
                    GoogleCalendarCheckAvailabilityToolSchema,
                    v.object({ type: v.literal('google.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    SlackSendMessageToolSchema,
                    v.object({ type: v.literal('slack.message.send') }),
                  ]),
                  v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
                  v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
                  v.intersect([
                    GoHighLevelCalendarAvailabilityToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    GoHighLevelCalendarEventCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactGetToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.get') }),
                  ]),
                  v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
                  v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
      v.union([
        v.intersect([CreateApiRequestToolDTOSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CreateCodeToolDTOSchema, v.object({ type: v.literal('CreateCodeToolDTO') })]),
        v.intersect([CreateDtmfToolDTOSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([CreateEndCallToolDTOSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([CreateFunctionToolDTOSchema, v.object({ type: v.literal('function') })]),
        v.intersect([
          CreateTransferCallToolDTOSchema,
          v.object({ type: v.literal('transferCall') }),
        ]),
        v.intersect([CreateHandoffToolDTOSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([CreateBashToolDTOSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([CreateComputerToolDTOSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([CreateTextEditorToolDTOSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([CreateQueryToolDTOSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          CreateGoogleCalendarCreateEventToolDTOSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          CreateGoogleSheetsRowAppendToolDTOSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          CreateSlackSendMessageToolDTOSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([CreateSmsToolDTOSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([CreateMcpToolDTOSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          CreateGoHighLevelCalendarEventCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          CreateGoHighLevelContactCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          CreateGoHighLevelContactGetToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([CreateSipRequestToolDTOSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([CreateVoicemailToolDTOSchema, v.object({ type: v.literal('voicemail') })]),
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
                v.union([
                  v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
                  v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
                  v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
                  v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
                  v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                  v.intersect([
                    KnowledgeBaseToolSchema,
                    v.object({ type: v.literal('knowledgeBase') }),
                  ]),
                  v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
                  v.intersect([
                    TransferCallToolSchema,
                    v.object({ type: v.literal('transferCall') }),
                  ]),
                  v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
                  v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
                  v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
                  v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
                  v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
                  v.intersect([
                    GoogleCalendarCreateEventToolSchema,
                    v.object({ type: v.literal('google.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoogleSheetsRowAppendToolSchema,
                    v.object({ type: v.literal('google.sheets.row.append') }),
                  ]),
                  v.intersect([
                    GoogleCalendarCheckAvailabilityToolSchema,
                    v.object({ type: v.literal('google.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    SlackSendMessageToolSchema,
                    v.object({ type: v.literal('slack.message.send') }),
                  ]),
                  v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
                  v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
                  v.intersect([
                    GoHighLevelCalendarAvailabilityToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    GoHighLevelCalendarEventCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactGetToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.get') }),
                  ]),
                  v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
                  v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
                v.union([
                  v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
                  v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
                  v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
                  v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
                  v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                  v.intersect([
                    KnowledgeBaseToolSchema,
                    v.object({ type: v.literal('knowledgeBase') }),
                  ]),
                  v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
                  v.intersect([
                    TransferCallToolSchema,
                    v.object({ type: v.literal('transferCall') }),
                  ]),
                  v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
                  v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
                  v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
                  v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
                  v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
                  v.intersect([
                    GoogleCalendarCreateEventToolSchema,
                    v.object({ type: v.literal('google.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoogleSheetsRowAppendToolSchema,
                    v.object({ type: v.literal('google.sheets.row.append') }),
                  ]),
                  v.intersect([
                    GoogleCalendarCheckAvailabilityToolSchema,
                    v.object({ type: v.literal('google.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    SlackSendMessageToolSchema,
                    v.object({ type: v.literal('slack.message.send') }),
                  ]),
                  v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
                  v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
                  v.intersect([
                    GoHighLevelCalendarAvailabilityToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    GoHighLevelCalendarEventCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactGetToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.get') }),
                  ]),
                  v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
                  v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
                v.union([
                  v.intersect([
                    ToolPinnedConflictResponseDTOSchema,
                    v.object({ error: v.literal('tool_pinned') }),
                  ]),
                  v.intersect([
                    ToolWriteConflictResponseDTOSchema,
                    v.object({ error: v.literal('tool_write_conflict') }),
                  ]),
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
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
                v.union([
                  v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
                  v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
                  v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
                  v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
                  v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                  v.intersect([
                    KnowledgeBaseToolSchema,
                    v.object({ type: v.literal('knowledgeBase') }),
                  ]),
                  v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
                  v.intersect([
                    TransferCallToolSchema,
                    v.object({ type: v.literal('transferCall') }),
                  ]),
                  v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
                  v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
                  v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
                  v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
                  v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
                  v.intersect([
                    GoogleCalendarCreateEventToolSchema,
                    v.object({ type: v.literal('google.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoogleSheetsRowAppendToolSchema,
                    v.object({ type: v.literal('google.sheets.row.append') }),
                  ]),
                  v.intersect([
                    GoogleCalendarCheckAvailabilityToolSchema,
                    v.object({ type: v.literal('google.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    SlackSendMessageToolSchema,
                    v.object({ type: v.literal('slack.message.send') }),
                  ]),
                  v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
                  v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
                  v.intersect([
                    GoHighLevelCalendarAvailabilityToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
                  ]),
                  v.intersect([
                    GoHighLevelCalendarEventCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactCreateToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.create') }),
                  ]),
                  v.intersect([
                    GoHighLevelContactGetToolSchema,
                    v.object({ type: v.literal('gohighlevel.contact.get') }),
                  ]),
                  v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
                  v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.union([
        v.intersect([UpdateApiRequestToolDTOSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([UpdateCodeToolDTOSchema, v.object({ type: v.literal('UpdateCodeToolDTO') })]),
        v.intersect([UpdateDtmfToolDTOSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([UpdateEndCallToolDTOSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([UpdateFunctionToolDTOSchema, v.object({ type: v.literal('function') })]),
        v.intersect([
          UpdateKnowledgeBaseToolDTOSchema,
          v.object({ type: v.literal('knowledgeBase') }),
        ]),
        v.intersect([
          UpdateTransferCallToolDTOSchema,
          v.object({ type: v.literal('transferCall') }),
        ]),
        v.intersect([UpdateHandoffToolDTOSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([UpdateBashToolDTOSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([UpdateComputerToolDTOSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([UpdateTextEditorToolDTOSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([UpdateQueryToolDTOSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          UpdateGoogleCalendarCreateEventToolDTOSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          UpdateGoogleSheetsRowAppendToolDTOSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          UpdateSlackSendMessageToolDTOSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([UpdateSmsToolDTOSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([UpdateMcpToolDTOSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          UpdateGoHighLevelContactCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          UpdateGoHighLevelContactGetToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([UpdateSipRequestToolDTOSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([UpdateVoicemailToolDTOSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
