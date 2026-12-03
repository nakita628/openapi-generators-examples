import { Elysia } from 'elysia'
import {
  AlignmentSchema,
  CharacterHeightSchema,
  CharacterStyleSchema,
  CharacterWidthSchema,
  DocumentQualifierSchema,
  ErrorConditionSchema,
  OutputBarcodeSchema,
  OutputContentSchema,
  OutputFormatSchema,
  OutputTextSchema,
  PredefinedContentSchema,
  PrintOutputSchema,
  PrintRequestSchema,
  PrintResponseSchema,
  ResponseSchema,
  ResponseModeSchema,
  ResultSchema,
} from '../../components/schemas'
import { PrintModel } from './model'

export const print = new Elysia()
  .model({
    Alignment: AlignmentSchema,
    CharacterHeight: CharacterHeightSchema,
    CharacterStyle: CharacterStyleSchema,
    CharacterWidth: CharacterWidthSchema,
    DocumentQualifier: DocumentQualifierSchema,
    ErrorCondition: ErrorConditionSchema,
    OutputBarcode: OutputBarcodeSchema,
    OutputContent: OutputContentSchema,
    OutputFormat: OutputFormatSchema,
    OutputText: OutputTextSchema,
    PredefinedContent: PredefinedContentSchema,
    PrintOutput: PrintOutputSchema,
    PrintRequest: PrintRequestSchema,
    PrintResponse: PrintResponseSchema,
    Response: ResponseSchema,
    ResponseMode: ResponseModeSchema,
    Result: ResultSchema,
  })
  .post('/print', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrintRequest',
    response: { 200: 'PrintResponse' },
    detail: {
      tags: [],
      summary: 'Print Request',
      description:
        'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
      operationId: 'postPrint',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
