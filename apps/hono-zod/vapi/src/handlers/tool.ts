import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator(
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
  .get('/tool/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/tool/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tool/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
