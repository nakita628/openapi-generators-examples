import { Elysia } from 'elysia'
import {
  AlignmentSchema,
  CharacterHeightSchema,
  CharacterStyleSchema,
  CharacterWidthSchema,
  DeviceSchema,
  DisplayOutputSchema,
  DisplayRequestSchema,
  DisplayResponseSchema,
  ErrorConditionSchema,
  InfoQualifySchema,
  MenuEntrySchema,
  MenuEntryTagSchema,
  OutputBarcodeSchema,
  OutputContentSchema,
  OutputFormatSchema,
  OutputResultSchema,
  OutputTextSchema,
  PredefinedContentSchema,
  ResponseSchema,
  ResultSchema,
} from '../../components/schemas'
import { DisplayModel } from './model'

export const display = new Elysia()
  .model({
    Alignment: AlignmentSchema,
    CharacterHeight: CharacterHeightSchema,
    CharacterStyle: CharacterStyleSchema,
    CharacterWidth: CharacterWidthSchema,
    Device: DeviceSchema,
    DisplayOutput: DisplayOutputSchema,
    DisplayRequest: DisplayRequestSchema,
    DisplayResponse: DisplayResponseSchema,
    ErrorCondition: ErrorConditionSchema,
    InfoQualify: InfoQualifySchema,
    MenuEntry: MenuEntrySchema,
    MenuEntryTag: MenuEntryTagSchema,
    OutputBarcode: OutputBarcodeSchema,
    OutputContent: OutputContentSchema,
    OutputFormat: OutputFormatSchema,
    OutputResult: OutputResultSchema,
    OutputText: OutputTextSchema,
    PredefinedContent: PredefinedContentSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
  })
  .post('/display', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisplayRequest',
    response: { 200: 'DisplayResponse' },
    detail: {
      tags: [],
      summary: 'Display Request',
      description:
        'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
      operationId: 'postDisplay',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
