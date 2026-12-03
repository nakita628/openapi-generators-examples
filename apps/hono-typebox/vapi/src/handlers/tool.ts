import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tool',
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          CreateApiRequestToolDTOSchema,
          Type.Object({ type: Type.Literal('apiRequest') }),
        ]),
        Type.Intersect([
          CreateCodeToolDTOSchema,
          Type.Object({ type: Type.Literal('CreateCodeToolDTO') }),
        ]),
        Type.Intersect([CreateDtmfToolDTOSchema, Type.Object({ type: Type.Literal('dtmf') })]),
        Type.Intersect([
          CreateEndCallToolDTOSchema,
          Type.Object({ type: Type.Literal('endCall') }),
        ]),
        Type.Intersect([
          CreateFunctionToolDTOSchema,
          Type.Object({ type: Type.Literal('function') }),
        ]),
        Type.Intersect([
          CreateTransferCallToolDTOSchema,
          Type.Object({ type: Type.Literal('transferCall') }),
        ]),
        Type.Intersect([
          CreateHandoffToolDTOSchema,
          Type.Object({ type: Type.Literal('handoff') }),
        ]),
        Type.Intersect([CreateBashToolDTOSchema, Type.Object({ type: Type.Literal('bash') })]),
        Type.Intersect([
          CreateComputerToolDTOSchema,
          Type.Object({ type: Type.Literal('computer') }),
        ]),
        Type.Intersect([
          CreateTextEditorToolDTOSchema,
          Type.Object({ type: Type.Literal('textEditor') }),
        ]),
        Type.Intersect([CreateQueryToolDTOSchema, Type.Object({ type: Type.Literal('query') })]),
        Type.Intersect([
          CreateGoogleCalendarCreateEventToolDTOSchema,
          Type.Object({ type: Type.Literal('google.calendar.event.create') }),
        ]),
        Type.Intersect([
          CreateGoogleSheetsRowAppendToolDTOSchema,
          Type.Object({ type: Type.Literal('google.sheets.row.append') }),
        ]),
        Type.Intersect([
          CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
          Type.Object({ type: Type.Literal('google.calendar.availability.check') }),
        ]),
        Type.Intersect([
          CreateSlackSendMessageToolDTOSchema,
          Type.Object({ type: Type.Literal('slack.message.send') }),
        ]),
        Type.Intersect([CreateSmsToolDTOSchema, Type.Object({ type: Type.Literal('sms') })]),
        Type.Intersect([CreateMcpToolDTOSchema, Type.Object({ type: Type.Literal('mcp') })]),
        Type.Intersect([
          CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.calendar.availability.check') }),
        ]),
        Type.Intersect([
          CreateGoHighLevelCalendarEventCreateToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.calendar.event.create') }),
        ]),
        Type.Intersect([
          CreateGoHighLevelContactCreateToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.contact.create') }),
        ]),
        Type.Intersect([
          CreateGoHighLevelContactGetToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.contact.get') }),
        ]),
        Type.Intersect([
          CreateSipRequestToolDTOSchema,
          Type.Object({ type: Type.Literal('sipRequest') }),
        ]),
        Type.Intersect([
          CreateVoicemailToolDTOSchema,
          Type.Object({ type: Type.Literal('voicemail') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          UpdateApiRequestToolDTOSchema,
          Type.Object({ type: Type.Literal('apiRequest') }),
        ]),
        Type.Intersect([
          UpdateCodeToolDTOSchema,
          Type.Object({ type: Type.Literal('UpdateCodeToolDTO') }),
        ]),
        Type.Intersect([UpdateDtmfToolDTOSchema, Type.Object({ type: Type.Literal('dtmf') })]),
        Type.Intersect([
          UpdateEndCallToolDTOSchema,
          Type.Object({ type: Type.Literal('endCall') }),
        ]),
        Type.Intersect([
          UpdateFunctionToolDTOSchema,
          Type.Object({ type: Type.Literal('function') }),
        ]),
        Type.Intersect([
          UpdateKnowledgeBaseToolDTOSchema,
          Type.Object({ type: Type.Literal('knowledgeBase') }),
        ]),
        Type.Intersect([
          UpdateTransferCallToolDTOSchema,
          Type.Object({ type: Type.Literal('transferCall') }),
        ]),
        Type.Intersect([
          UpdateHandoffToolDTOSchema,
          Type.Object({ type: Type.Literal('handoff') }),
        ]),
        Type.Intersect([UpdateBashToolDTOSchema, Type.Object({ type: Type.Literal('bash') })]),
        Type.Intersect([
          UpdateComputerToolDTOSchema,
          Type.Object({ type: Type.Literal('computer') }),
        ]),
        Type.Intersect([
          UpdateTextEditorToolDTOSchema,
          Type.Object({ type: Type.Literal('textEditor') }),
        ]),
        Type.Intersect([UpdateQueryToolDTOSchema, Type.Object({ type: Type.Literal('query') })]),
        Type.Intersect([
          UpdateGoogleCalendarCreateEventToolDTOSchema,
          Type.Object({ type: Type.Literal('google.calendar.event.create') }),
        ]),
        Type.Intersect([
          UpdateGoogleSheetsRowAppendToolDTOSchema,
          Type.Object({ type: Type.Literal('google.sheets.row.append') }),
        ]),
        Type.Intersect([
          UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
          Type.Object({ type: Type.Literal('google.calendar.availability.check') }),
        ]),
        Type.Intersect([
          UpdateSlackSendMessageToolDTOSchema,
          Type.Object({ type: Type.Literal('slack.message.send') }),
        ]),
        Type.Intersect([UpdateSmsToolDTOSchema, Type.Object({ type: Type.Literal('sms') })]),
        Type.Intersect([UpdateMcpToolDTOSchema, Type.Object({ type: Type.Literal('mcp') })]),
        Type.Intersect([
          UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.calendar.availability.check') }),
        ]),
        Type.Intersect([
          UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.calendar.event.create') }),
        ]),
        Type.Intersect([
          UpdateGoHighLevelContactCreateToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.contact.create') }),
        ]),
        Type.Intersect([
          UpdateGoHighLevelContactGetToolDTOSchema,
          Type.Object({ type: Type.Literal('gohighlevel.contact.get') }),
        ]),
        Type.Intersect([
          UpdateSipRequestToolDTOSchema,
          Type.Object({ type: Type.Literal('sipRequest') }),
        ]),
        Type.Intersect([
          UpdateVoicemailToolDTOSchema,
          Type.Object({ type: Type.Literal('voicemail') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
