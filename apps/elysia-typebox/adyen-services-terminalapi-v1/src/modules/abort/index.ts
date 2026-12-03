import { Elysia } from 'elysia'
import {
  AbortRequestSchema,
  AbortResponseSchema,
  AlignmentSchema,
  CharacterHeightSchema,
  CharacterStyleSchema,
  CharacterWidthSchema,
  DeviceSchema,
  DisplayOutputSchema,
  InfoQualifySchema,
  MenuEntrySchema,
  MenuEntryTagSchema,
  MessageCategorySchema,
  MessageReferenceSchema,
  OutputBarcodeSchema,
  OutputContentSchema,
  OutputFormatSchema,
  OutputTextSchema,
  PredefinedContentSchema,
} from '../../components/schemas'
import { AbortModel } from './model'

export const abort = new Elysia()
  .model({
    AbortRequest: AbortRequestSchema,
    AbortResponse: AbortResponseSchema,
    Alignment: AlignmentSchema,
    CharacterHeight: CharacterHeightSchema,
    CharacterStyle: CharacterStyleSchema,
    CharacterWidth: CharacterWidthSchema,
    Device: DeviceSchema,
    DisplayOutput: DisplayOutputSchema,
    InfoQualify: InfoQualifySchema,
    MenuEntry: MenuEntrySchema,
    MenuEntryTag: MenuEntryTagSchema,
    MessageCategory: MessageCategorySchema,
    MessageReference: MessageReferenceSchema,
    OutputBarcode: OutputBarcodeSchema,
    OutputContent: OutputContentSchema,
    OutputFormat: OutputFormatSchema,
    OutputText: OutputTextSchema,
    PredefinedContent: PredefinedContentSchema,
  })
  .post('/abort', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbortRequest',
    response: { 200: 'AbortResponse' },
    detail: {
      tags: [],
      summary: 'Abort Request',
      description:
        'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
      operationId: 'postAbort',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
