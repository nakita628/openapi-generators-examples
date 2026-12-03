import { Elysia } from 'elysia'
import {
  AlignmentSchema,
  CharacterHeightSchema,
  CharacterStyleSchema,
  CharacterWidthSchema,
  DeviceSchema,
  DisplayOutputSchema,
  EnableServiceRequestSchema,
  EnableServiceResponseSchema,
  ErrorConditionSchema,
  InfoQualifySchema,
  MenuEntrySchema,
  MenuEntryTagSchema,
  OutputBarcodeSchema,
  OutputContentSchema,
  OutputFormatSchema,
  OutputTextSchema,
  PredefinedContentSchema,
  ResponseSchema,
  ResultSchema,
  ServicesEnabledSchema,
  TransactionActionSchema,
} from '../../components/schemas'
import { EnableserviceModel } from './model'

export const enableservice = new Elysia()
  .model({
    Alignment: AlignmentSchema,
    CharacterHeight: CharacterHeightSchema,
    CharacterStyle: CharacterStyleSchema,
    CharacterWidth: CharacterWidthSchema,
    Device: DeviceSchema,
    DisplayOutput: DisplayOutputSchema,
    EnableServiceRequest: EnableServiceRequestSchema,
    EnableServiceResponse: EnableServiceResponseSchema,
    ErrorCondition: ErrorConditionSchema,
    InfoQualify: InfoQualifySchema,
    MenuEntry: MenuEntrySchema,
    MenuEntryTag: MenuEntryTagSchema,
    OutputBarcode: OutputBarcodeSchema,
    OutputContent: OutputContentSchema,
    OutputFormat: OutputFormatSchema,
    OutputText: OutputTextSchema,
    PredefinedContent: PredefinedContentSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
    ServicesEnabled: ServicesEnabledSchema,
    TransactionAction: TransactionActionSchema,
  })
  .post('/enableservice', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnableServiceRequest',
    response: { 200: 'EnableServiceResponse' },
    detail: {
      tags: [],
      summary: 'EnableService Request',
      description:
        'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
      operationId: 'postEnableservice',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
