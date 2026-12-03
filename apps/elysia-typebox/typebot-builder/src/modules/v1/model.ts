import { t, type UnwrapSchema } from 'elysia'
import {
  AbTestSchema,
  AnthropicSchema,
  AskAssistantSchema,
  AskModelSchema,
  AudioSchema,
  BlinkSchema,
  CalComSchema,
  CardsSchema,
  ChatNodeSchema,
  ChatwootSchema,
  ChoiceInputSchema,
  CodeSchema,
  ConditionSchema,
  CreateImageSchema,
  CreateSpeechSchema,
  CreateTranscriptionSchema,
  DateInputSchema,
  DeepseekSchema,
  DifyAiSchema,
  ElevenlabsSchema,
  EmailSchema,
  EmailInputSchema,
  EmbedSchema,
  FileInputSchema,
  GenerateVariablesSchema,
  GetUsersSchema,
  GmailSchema,
  GoogleSchema,
  GoogleAnalyticsSchema,
  GoogleSheetsSchema,
  GroqSchema,
  ImageSchema,
  InsertARowSchema,
  JumpSchema,
  LeadSchema,
  MakeComSchema,
  MistralSchema,
  NocodbSchema,
  NumberInputSchema,
  OpenRouterSchema,
  OpenaiSchema,
  PabblySchema,
  PaymentInputSchema,
  PerplexitySchema,
  PhoneNumberInputSchema,
  PictureChoiceInputSchema,
  PixelSchema,
  PosthogSchema,
  QrCodeSchema,
  QueryKnowledgeBaseSchema,
  RatingInputSchema,
  RedirectSchema,
  ReturnSchema,
  SegmentSchema,
  SendChatMessageSchema,
  SetVariableSchema,
  StartSchema,
  TextSchema,
  TextInputSchema,
  TimeInputSchema,
  TogetherAiSchema,
  TypebotLinkSchema,
  UrlInputSchema,
  VideoSchema,
  WaitSchema,
  WebhookSchema,
  ZapierSchema,
  ZendeskSchema,
} from '../../components/schemas'

export const V1Model = {
  getLinkedTypebotsParams: t.Object({ typebotId: t.String() }),
  getLinkedTypebotsResponse200: t.Object({
    typebots: t.Array(
      t.Union([
        t.Object({
          version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('text'),
                      content: t.Optional(
                        t.Object({
                          html: t.Optional(t.Unknown()),
                          richText: t.Optional(t.Unknown()),
                          plainText: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    ImageSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('video'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          type: t.Optional(t.Unknown()),
                          height: t.Optional(t.Unknown()),
                          aspectRatio: t.Optional(t.Unknown()),
                          maxWidth: t.Optional(t.Unknown()),
                          queryParamsStr: t.Optional(t.Unknown()),
                          areControlsDisplayed: t.Optional(t.Unknown()),
                          isAutoplayEnabled: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('embed'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.Unknown()),
                          height: t.Optional(t.Unknown()),
                          waitForEvent: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('number input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          labels: t.Optional(t.Unknown()),
                          min: t.Optional(t.Unknown()),
                          max: t.Optional(t.Unknown()),
                          step: t.Optional(t.Unknown()),
                          locale: t.Optional(t.Unknown()),
                          style: t.Optional(t.Unknown()),
                          currency: t.Optional(t.Unknown()),
                          unit: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('rating input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          buttonType: t.Optional(t.Unknown()),
                          length: t.Optional(t.Unknown()),
                          startsAt: t.Optional(t.Unknown()),
                          labels: t.Optional(t.Unknown()),
                          customIcon: t.Optional(t.Unknown()),
                          isOneClickSubmitEnabled: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    CardsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('choice input'),
                      items: t.Array(t.Union([t.Unknown(), t.Null()])),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          isMultipleChoice: t.Optional(t.Unknown()),
                          buttonLabel: t.Optional(t.Unknown()),
                          dynamicVariableId: t.Optional(t.Unknown()),
                          isSearchable: t.Optional(t.Unknown()),
                          searchInputPlaceholder: t.Optional(t.Unknown()),
                          areInitialSearchButtonsVisible: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('file input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          isRequired: t.Optional(t.Unknown()),
                          isMultipleAllowed: t.Optional(t.Unknown()),
                          labels: t.Optional(t.Unknown()),
                          allowedFileTypes: t.Optional(t.Unknown()),
                          capture: t.Optional(t.Unknown()),
                          sizeLimit: t.Optional(t.Unknown()),
                          visibility: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('picture choice input'),
                      items: t.Array(t.Union([t.Unknown(), t.Null()])),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          isMultipleChoice: t.Optional(t.Unknown()),
                          isSearchable: t.Optional(t.Unknown()),
                          buttonLabel: t.Optional(t.Unknown()),
                          searchInputPlaceholder: t.Optional(t.Unknown()),
                          dynamicItems: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Condition'),
                      items: t.Array(t.Union([t.Unknown(), t.Null()])),
                      options: t.Optional(t.Not(t.Unknown())),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('AB test'),
                      items: t.Tuple([
                        t.Union([t.Unknown(), t.Null()]),
                        t.Union([t.Unknown(), t.Null()]),
                      ]),
                      options: t.Optional(t.Object({ aPercent: t.Optional(t.Unknown()) })),
                    }),
                  ]),
                  t.Union([
                    ChatwootSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Analytics'),
                      options: t.Optional(
                        t.Object({
                          trackingId: t.Optional(t.Unknown()),
                          category: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          label: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          sendTo: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('OpenAI'),
                      options: t.Optional(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    }),
                    EmailSchema,
                    PixelSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Sheets'),
                      options: t.Optional(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Make.com'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Unknown()),
                          responseVariableMapping: t.Optional(t.Unknown()),
                          isCustomBody: t.Optional(t.Unknown()),
                          isExecutedOnClient: t.Optional(t.Unknown()),
                          webhook: t.Optional(t.Unknown()),
                          timeout: t.Optional(t.Unknown()),
                          proxyCredentialsId: t.Optional(t.Unknown()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Pabbly'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Unknown()),
                          responseVariableMapping: t.Optional(t.Unknown()),
                          isCustomBody: t.Optional(t.Unknown()),
                          isExecutedOnClient: t.Optional(t.Unknown()),
                          webhook: t.Optional(t.Unknown()),
                          timeout: t.Optional(t.Unknown()),
                          proxyCredentialsId: t.Optional(t.Unknown()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Unknown()),
                          responseVariableMapping: t.Optional(t.Unknown()),
                          isCustomBody: t.Optional(t.Unknown()),
                          isExecutedOnClient: t.Optional(t.Unknown()),
                          webhook: t.Optional(t.Unknown()),
                          timeout: t.Optional(t.Unknown()),
                          proxyCredentialsId: t.Optional(t.Unknown()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Zapier'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Unknown()),
                          responseVariableMapping: t.Optional(t.Unknown()),
                          isCustomBody: t.Optional(t.Unknown()),
                          isExecutedOnClient: t.Optional(t.Unknown()),
                          webhook: t.Optional(t.Unknown()),
                          timeout: t.Optional(t.Unknown()),
                          proxyCredentialsId: t.Optional(t.Unknown()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                  ]),
                ]),
              ),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          name: t.String(),
        }),
        t.Object({
          version: t.UnionEnum(['6', '6.1'], { default: undefined }),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('text'),
                      content: t.Optional(
                        t.Object({
                          html: t.Optional(t.Unknown()),
                          richText: t.Optional(t.Unknown()),
                          plainText: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    ImageSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('video'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          type: t.Optional(t.Unknown()),
                          height: t.Optional(t.Unknown()),
                          aspectRatio: t.Optional(t.Unknown()),
                          maxWidth: t.Optional(t.Unknown()),
                          queryParamsStr: t.Optional(t.Unknown()),
                          areControlsDisplayed: t.Optional(t.Unknown()),
                          isAutoplayEnabled: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('embed'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.Unknown()),
                          height: t.Optional(t.Unknown()),
                          waitForEvent: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('number input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          labels: t.Optional(t.Unknown()),
                          min: t.Optional(t.Unknown()),
                          max: t.Optional(t.Unknown()),
                          step: t.Optional(t.Unknown()),
                          locale: t.Optional(t.Unknown()),
                          style: t.Optional(t.Unknown()),
                          currency: t.Optional(t.Unknown()),
                          unit: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('rating input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.Unknown()),
                          buttonType: t.Optional(t.Unknown()),
                          length: t.Optional(t.Unknown()),
                          startsAt: t.Optional(t.Unknown()),
                          labels: t.Optional(t.Unknown()),
                          customIcon: t.Optional(t.Unknown()),
                          isOneClickSubmitEnabled: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    ConditionSchema,
                    AbTestSchema,
                    WebhookSchema,
                  ]),
                  t.Union([
                    ChatwootSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Analytics'),
                      options: t.Optional(
                        t.Object({
                          trackingId: t.Optional(t.Unknown()),
                          category: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          label: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          sendTo: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('OpenAI'),
                      options: t.Optional(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    }),
                    EmailSchema,
                    PixelSchema,
                    GoogleSheetsSchema,
                    MakeComSchema,
                    PabblySchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Unknown()),
                          responseVariableMapping: t.Optional(t.Unknown()),
                          isCustomBody: t.Optional(t.Unknown()),
                          isExecutedOnClient: t.Optional(t.Unknown()),
                          webhook: t.Optional(t.Unknown()),
                          timeout: t.Optional(t.Unknown()),
                          proxyCredentialsId: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('openai'),
                      options: t.Optional(
                        t.Union([
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('dify-ai'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown(), t.Unknown()])),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('mistral'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown(), t.Unknown()])),
                    }),
                    ElevenlabsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('anthropic'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown(), t.Unknown()])),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('together-ai'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('open-router'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('groq'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('perplexity'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('deepseek'),
                      options: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('blink'),
                      options: t.Optional(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    }),
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          name: t.String(),
        }),
      ]),
    ),
  }),
  getLinkedTypebotsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  getLinkedTypebotsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  getLinkedTypebotsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  getLinkedTypebotsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  getLinkedTypebotsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetInDepthAnalyticsDataParams: t.Object({ typebotId: t.String() }),
  analyticsGetInDepthAnalyticsDataQuery: t.Object({
    timeFilter: t.Optional(
      t.UnionEnum(
        ['today', 'last7Days', 'last30Days', 'monthToDate', 'lastMonth', 'yearToDate', 'allTime'],
        { default: 'last7Days' },
      ),
    ),
    timeZone: t.Optional(t.String()),
  }),
  analyticsGetInDepthAnalyticsDataResponse200: t.Object({
    totalAnswers: t.Array(
      t.Object({ blockId: t.String(), itemId: t.Optional(t.String()), total: t.Number() }),
    ),
    offDefaultPathVisitedEdges: t.Array(
      t.Object({
        id: t.String(),
        total: t.Number(),
        to: t.Union([t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }), t.Null()]),
      }),
    ),
  }),
  analyticsGetInDepthAnalyticsDataResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetInDepthAnalyticsDataResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetInDepthAnalyticsDataResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetInDepthAnalyticsDataResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetInDepthAnalyticsDataResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetStatsParams: t.Object({ typebotId: t.String() }),
  analyticsGetStatsQuery: t.Object({
    timeFilter: t.Optional(
      t.UnionEnum(
        ['today', 'last7Days', 'last30Days', 'monthToDate', 'lastMonth', 'yearToDate', 'allTime'],
        { default: 'last7Days' },
      ),
    ),
    timeZone: t.Optional(t.String()),
  }),
  analyticsGetStatsResponse200: t.Object({
    stats: t.Object({
      totalViews: t.Number(),
      totalStarts: t.Number(),
      totalCompleted: t.Number(),
    }),
  }),
  analyticsGetStatsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetStatsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetStatsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetStatsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  analyticsGetStatsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  spacesPatchParams: t.Object({ workspaceId: t.Unknown(), spaceId: t.Unknown() }),
  spacesPatchBody: t.Object(
    {
      name: t.Optional(t.Union([t.Unknown(), t.Null()])),
      icon: t.Optional(t.Union([t.Union([t.Union([t.String(), t.String()]), t.Null()]), t.Null()])),
    },
    { additionalProperties: false },
  ),
  spacesPatchResponse200: t.Union([t.Unknown(), t.Not(t.Unknown())]),
  spacesPatchResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  spacesPatchResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  spacesPatchResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  spacesPatchResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  spacesPatchResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListWorkspacesResponse200: t.Object({
    workspaces: t.Array(
      t.Object({
        id: t.String(),
        name: t.String(),
        icon: t.Union([t.String(), t.Null()]),
        plan: t.UnionEnum(
          ['FREE', 'STARTER', 'PRO', 'LIFETIME', 'OFFERED', 'CUSTOM', 'UNLIMITED', 'ENTERPRISE'],
          { default: undefined },
        ),
      }),
    ),
  }),
  workspaceListWorkspacesResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListWorkspacesResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListWorkspacesResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListWorkspacesResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListWorkspacesResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceCreateWorkspaceBody: t.Object({ icon: t.Optional(t.String()), name: t.String() }),
  workspaceCreateWorkspaceResponse200: t.Object({
    workspace: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      name: t.String(),
      icon: t.Union([t.String(), t.Null()]),
      plan: t.UnionEnum(
        ['FREE', 'STARTER', 'PRO', 'LIFETIME', 'OFFERED', 'CUSTOM', 'UNLIMITED', 'ENTERPRISE'],
        { default: undefined },
      ),
      stripeId: t.Union([t.String(), t.Null()]),
      settings: t.Union([t.Object({}), t.Null()]),
      isSuspended: t.Boolean(),
      isPastDue: t.Boolean(),
      isVerified: t.Union([t.Boolean(), t.Null()]),
      chatsHardLimit: t.Union([t.Number(), t.Null()]),
      lastActivityAt: t.Union([t.Date(), t.Null()]),
    }),
  }),
  workspaceCreateWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceCreateWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceCreateWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceCreateWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceCreateWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceGetWorkspaceParams: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  workspaceGetWorkspaceResponse200: t.Object({
    workspace: t.Union([
      t.Object({
        id: t.String(),
        createdAt: t.Date(),
        updatedAt: t.Date(),
        name: t.String(),
        icon: t.Union([t.String(), t.Null()]),
        plan: t.UnionEnum(
          ['FREE', 'STARTER', 'PRO', 'LIFETIME', 'OFFERED', 'CUSTOM', 'UNLIMITED', 'ENTERPRISE'],
          { default: undefined },
        ),
        stripeId: t.Union([t.String(), t.Null()]),
        settings: t.Union([t.Object({}), t.Null()]),
        customChatsLimit: t.Union([t.Number(), t.Null()]),
        customSeatsLimit: t.Union([t.Number(), t.Null()]),
        isSuspended: t.Boolean(),
        isPastDue: t.Boolean(),
        isVerified: t.Union([t.Boolean(), t.Null()]),
        chatsHardLimit: t.Union([t.Number(), t.Null()]),
        lastActivityAt: t.Union([t.Date(), t.Null()]),
      }),
      t.Object({
        id: t.String(),
        name: t.String(),
        icon: t.Union([t.String(), t.Null()]),
        plan: t.UnionEnum(
          ['FREE', 'STARTER', 'PRO', 'LIFETIME', 'OFFERED', 'CUSTOM', 'UNLIMITED', 'ENTERPRISE'],
          { default: undefined },
        ),
        isSuspended: t.Boolean(),
        isPastDue: t.Boolean(),
        isVerified: t.Union([t.Boolean(), t.Null()]),
      }),
    ]),
    currentUserMode: t.UnionEnum(['read', 'write', 'guest'], { default: undefined }),
  }),
  workspaceGetWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceGetWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceGetWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceGetWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceGetWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceDeleteWorkspaceParams: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  workspaceDeleteWorkspaceResponse200: t.Object({ message: t.String() }),
  workspaceDeleteWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceDeleteWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceDeleteWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceDeleteWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceDeleteWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceUpdateWorkspaceParams: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  workspaceUpdateWorkspaceBody: t.Object({
    name: t.Optional(t.String()),
    icon: t.Optional(t.String()),
  }),
  workspaceUpdateWorkspaceResponse200: t.Object({
    workspace: t.Object({ name: t.String(), icon: t.Union([t.String(), t.Null()]) }),
  }),
  workspaceUpdateWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceUpdateWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceUpdateWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceUpdateWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceUpdateWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListMembersInWorkspaceParams: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  workspaceListMembersInWorkspaceResponse200: t.Object({
    members: t.Array(
      t.Object({
        workspaceId: t.String(),
        userId: t.String(),
        user: t.Object({
          name: t.Union([t.String(), t.Null()]),
          email: t.Union([t.String(), t.Null()]),
          image: t.Union([t.String(), t.Null()]),
        }),
        role: t.UnionEnum(['ADMIN', 'MEMBER', 'GUEST'], { default: undefined }),
      }),
    ),
  }),
  workspaceListMembersInWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListMembersInWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListMembersInWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListMembersInWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListMembersInWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListInvitationsInWorkspaceParams: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  workspaceListInvitationsInWorkspaceResponse200: t.Object({
    invitations: t.Array(
      t.Object({
        id: t.String(),
        createdAt: t.Date(),
        updatedAt: t.Date(),
        email: t.String(),
        type: t.UnionEnum(['ADMIN', 'MEMBER', 'GUEST'], { default: undefined }),
      }),
    ),
  }),
  workspaceListInvitationsInWorkspaceResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListInvitationsInWorkspaceResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListInvitationsInWorkspaceResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListInvitationsInWorkspaceResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  workspaceListInvitationsInWorkspaceResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotListTypebotsQuery: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
    folderId: t.Optional(t.String()),
  }),
  typebotListTypebotsResponse200: t.Object({
    typebots: t.Array(
      t.Object({
        name: t.String(),
        icon: t.Union([t.String(), t.Null()]),
        id: t.String(),
        spaceId: t.Union([t.String(), t.Null()]),
        createdAt: t.Date(),
        publishedTypebotId: t.Optional(t.String()),
        accessRight: t.UnionEnum(['read', 'write', 'guest'], { default: undefined }),
      }),
    ),
  }),
  typebotListTypebotsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotListTypebotsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotListTypebotsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotListTypebotsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotListTypebotsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotCreateTypebotBody: t.Object({
    workspaceId: t.String(),
    typebot: t.Object({
      name: t.Optional(t.String()),
      icon: t.Optional(t.Union([t.String(), t.Null()])),
      selectedThemeTemplateId: t.Optional(t.Union([t.String(), t.Null()])),
      groups: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            title: t.String(),
            graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
            blocks: t.Array(
              t.Union([
                StartSchema,
                t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                t.Union([
                  TextInputSchema,
                  EmailInputSchema,
                  NumberInputSchema,
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  RatingInputSchema,
                  CardsSchema,
                  ChoiceInputSchema,
                  FileInputSchema,
                  PictureChoiceInputSchema,
                ]),
                t.Union([
                  CodeSchema,
                  RedirectSchema,
                  SetVariableSchema,
                  TypebotLinkSchema,
                  WaitSchema,
                  JumpSchema,
                  ReturnSchema,
                  ConditionSchema,
                  AbTestSchema,
                  WebhookSchema,
                ]),
                t.Union([
                  ChatwootSchema,
                  GoogleAnalyticsSchema,
                  OpenaiSchema,
                  EmailSchema,
                  PixelSchema,
                  GoogleSheetsSchema,
                  MakeComSchema,
                  PabblySchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Webhook', {
                      description: 'Legacy name for HTTP Request block',
                    }),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(
                          t.Array(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              variableId: t.Optional(t.Unknown()),
                              value: t.Optional(t.Unknown()),
                            }),
                          ),
                        ),
                        responseVariableMapping: t.Optional(
                          t.Array(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              variableId: t.Optional(t.Unknown()),
                              bodyPath: t.Optional(t.Unknown()),
                            }),
                          ),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            queryParams: t.Optional(t.Array(t.Unknown())),
                            headers: t.Optional(t.Array(t.Unknown())),
                            method: t.Optional(
                              t.UnionEnum(
                                [
                                  'POST',
                                  'GET',
                                  'PUT',
                                  'DELETE',
                                  'PATCH',
                                  'HEAD',
                                  'CONNECT',
                                  'OPTIONS',
                                  'TRACE',
                                ],
                                { default: undefined },
                              ),
                            ),
                            url: t.Optional(t.String()),
                            body: t.Optional(t.String()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  ZapierSchema,
                ]),
                t.Union([
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('openai'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          baseUrl: t.Optional(t.String()),
                          apiVersion: t.Optional(t.String()),
                          credentialsId: t.Optional(t.String()),
                          action: t.Optional(t.Not(t.Unknown())),
                        }),
                        t.Object({
                          baseUrl: t.Optional(t.String()),
                          apiVersion: t.Optional(t.String()),
                          credentialsId: t.Optional(t.String()),
                          action: t.Literal('Create chat completion'),
                          model: t.Optional(t.String()),
                          messages: t.Optional(t.Array(t.Unknown())),
                          tools: t.Optional(t.Array(t.Unknown())),
                          temperature: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                          responseMapping: t.Optional(t.Array(t.Unknown())),
                        }),
                        AskAssistantSchema,
                        AskModelSchema,
                        GenerateVariablesSchema,
                        t.Object({
                          baseUrl: t.Optional(t.String()),
                          apiVersion: t.Optional(t.String()),
                          credentialsId: t.Optional(t.String()),
                          action: t.Literal('Create speech'),
                          model: t.Optional(t.String()),
                          input: t.Optional(t.String()),
                          instructions: t.Optional(t.String()),
                          voice: t.Optional(
                            t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                              default: undefined,
                            }),
                          ),
                          saveUrlInVariableId: t.Optional(t.String()),
                        }),
                        CreateTranscriptionSchema,
                      ]),
                    ),
                  }),
                  CalComSchema,
                  ChatNodeSchema,
                  QrCodeSchema,
                  DifyAiSchema,
                  MistralSchema,
                  ElevenlabsSchema,
                  AnthropicSchema,
                  TogetherAiSchema,
                  OpenRouterSchema,
                  NocodbSchema,
                  SegmentSchema,
                  GroqSchema,
                  ZendeskSchema,
                  PosthogSchema,
                  PerplexitySchema,
                  DeepseekSchema,
                  BlinkSchema,
                  GmailSchema,
                ]),
              ]),
            ),
          }),
        ),
      ),
      events: t.Optional(
        t.Tuple([
          t.Object({
            id: t.String(),
            outgoingEdgeId: t.Optional(t.String()),
            graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
            type: t.Literal('start'),
          }),
        ]),
      ),
      theme: t.Optional(
        t.Object({
          general: t.Optional(
            t.Object({
              font: t.Optional(
                t.Union([
                  t.String(),
                  t.Union([
                    GoogleSchema,
                    t.Object({
                      type: t.Literal('Custom'),
                      family: t.Optional(t.String()),
                      css: t.Optional(t.String()),
                      url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                    }),
                  ]),
                ]),
              ),
              background: t.Optional(
                t.Object({
                  type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                  content: t.Optional(t.String()),
                }),
              ),
              progressBar: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  color: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                  thickness: t.Optional(t.Number()),
                  position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
                }),
              ),
            }),
          ),
          chat: t.Optional(
            t.Object({
              container: t.Optional(
                t.Object({
                  maxWidth: t.Optional(t.String()),
                  maxHeight: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              hostAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              guestAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              hostBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              guestBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              buttons: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              inputs: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                  placeholderColor: t.Optional(t.String()),
                }),
              ),
              roundness: t.Optional(
                t.UnionEnum(['none', 'medium', 'large'], {
                  description: 'Deprecated, use `container.border.roundeness` instead',
                  default: undefined,
                }),
              ),
              buttonsInput: t.Optional(
                t.Object({
                  layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                }),
              ),
            }),
          ),
          customCss: t.Optional(t.String()),
        }),
      ),
      settings: t.Optional(
        t.Object({
          general: t.Optional(
            t.Object({
              isBrandingEnabled: t.Optional(t.Boolean()),
              isTypingEmulationEnabled: t.Optional(t.Boolean()),
              isInputPrefillEnabled: t.Optional(t.Boolean()),
              isHideQueryParamsEnabled: t.Optional(t.Boolean()),
              isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
              rememberUser: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                }),
              ),
              systemMessages: t.Optional(
                t.Object({
                  invalidMessage: t.Optional(t.String()),
                  botClosed: t.Optional(t.String()),
                  networkErrorTitle: t.Optional(t.String()),
                  networkErrorMessage: t.Optional(t.String()),
                  popupBlockedTitle: t.Optional(t.String()),
                  popupBlockedDescription: t.Optional(t.String()),
                  popupBlockedButtonLabel: t.Optional(t.String()),
                  fileUploadError: t.Optional(t.String()),
                  fileUploadSizeError: t.Optional(t.String()),
                  whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          typingEmulation: t.Optional(
            t.Object({
              enabled: t.Optional(t.Boolean()),
              speed: t.Optional(t.Number()),
              maxDelay: t.Optional(t.Number()),
              delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
              isDisabledOnFirstMessage: t.Optional(t.Boolean()),
            }),
          ),
          metadata: t.Optional(
            t.Object({
              title: t.Optional(t.String()),
              description: t.Optional(t.String()),
              imageUrl: t.Optional(t.String()),
              favIconUrl: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
              googleTagManagerId: t.Optional(t.String()),
              allowIndexing: t.Optional(t.Boolean()),
            }),
          ),
          whatsApp: t.Optional(
            t.Object({
              isEnabled: t.Optional(t.Boolean()),
              startCondition: t.Optional(
                t.Object({
                  logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                  comparisons: t.Array(
                    t.Object({
                      id: t.String(),
                      comparisonOperator: t.Optional(
                        t.UnionEnum(
                          [
                            'Equal to',
                            'Not equal',
                            'Contains',
                            'Does not contain',
                            'Greater than',
                            'Greater or equal to',
                            'Less than',
                            'Less or equal to',
                            'Is set',
                            'Is empty',
                            'Starts with',
                            'Ends with',
                            'Matches regex',
                            'Does not match regex',
                          ],
                          { default: undefined },
                        ),
                      ),
                      value: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
              sessionExpiryTimeout: t.Optional(
                t.Number({
                  minimum: 0.01,
                  maximum: 48,
                  description: 'Expiration delay in hours after latest interaction',
                }),
              ),
              errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
              isWebhookForwardingEnabled: t.Optional(t.Boolean()),
              webhookForwardingEventTypes: t.Optional(
                t.Array(
                  t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], {
                    default: undefined,
                  }),
                ),
              ),
            }),
          ),
          publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
          security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
        }),
      ),
      folderId: t.Optional(t.Union([t.String(), t.Null()])),
      variables: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            name: t.String(),
            isSessionVariable: t.Optional(t.Boolean()),
            value: t.Optional(
              t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
            ),
          }),
        ),
      ),
      edges: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            from: t.Union([
              t.Object({
                blockId: t.String(),
                itemId: t.Optional(t.String()),
                pathId: t.Optional(t.String()),
              }),
              t.Object({ eventId: t.String() }),
            ]),
            to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
          }),
        ),
      ),
      resultsTablePreferences: t.Optional(
        t.Union([
          t.Object({
            columnsOrder: t.Array(t.String()),
            columnsVisibility: t.Record(t.String(), t.Boolean()),
            columnsWidth: t.Record(t.String(), t.Number()),
          }),
          t.Null(),
        ]),
      ),
      publicId: t.Optional(t.Union([t.String(), t.Null()])),
      customDomain: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
  typebotCreateTypebotResponse200: t.Object({
    typebot: t.Object({
      version: t.UnionEnum(['6', '6.1'], { default: undefined }),
      id: t.String(),
      name: t.String(),
      events: t.Tuple([
        t.Object({
          id: t.String(),
          outgoingEdgeId: t.Optional(t.String()),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          type: t.Literal('start'),
        }),
      ]),
      groups: t.Array(
        t.Object({
          id: t.String(),
          title: t.String(),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          blocks: t.Array(
            t.Union([
              StartSchema,
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('text'),
                  content: t.Optional(
                    t.Object({
                      html: t.Optional(t.String()),
                      richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      plainText: t.Optional(t.String()),
                    }),
                  ),
                }),
                ImageSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('video'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      id: t.Optional(t.String()),
                      type: t.Optional(
                        t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                          default: undefined,
                        }),
                      ),
                      height: t.Optional(t.Unknown()),
                      aspectRatio: t.Optional(t.String()),
                      maxWidth: t.Optional(t.String()),
                      queryParamsStr: t.Optional(t.String()),
                      areControlsDisplayed: t.Optional(t.Boolean()),
                      isAutoplayEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('embed'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      height: t.Optional(t.Unknown()),
                      waitForEvent: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          name: t.Optional(t.String()),
                          saveDataInVariableId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                }),
                AudioSchema,
              ]),
              t.Union([
                TextInputSchema,
                EmailInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('number input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      labels: t.Optional(
                        t.Object({
                          placeholder: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      min: t.Optional(t.Unknown()),
                      max: t.Optional(t.Unknown()),
                      step: t.Optional(t.Unknown()),
                      locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                      style: t.Optional(
                        t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                          default: undefined,
                        }),
                      ),
                      currency: t.Optional(t.String()),
                      unit: t.Optional(
                        t.UnionEnum(
                          [
                            'acre',
                            'bit',
                            'byte',
                            'celsius',
                            'centimeter',
                            'day',
                            'degree',
                            'fahrenheit',
                            'fluid-ounce',
                            'foot',
                            'gallon',
                            'gigabit',
                            'gigabyte',
                            'gram',
                            'hectare',
                            'hour',
                            'inch',
                            'kilobit',
                            'kilobyte',
                            'kilogram',
                            'kilometer',
                            'liter',
                            'megabit',
                            'megabyte',
                            'meter',
                            'microsecond',
                            'mile',
                            'mile-scandinavian',
                            'milliliter',
                            'millimeter',
                            'millisecond',
                            'minute',
                            'month',
                            'nanosecond',
                            'ounce',
                            'percent',
                            'petabyte',
                            'pound',
                            'second',
                            'stone',
                            'terabit',
                            'terabyte',
                            'week',
                            'yard',
                            'year',
                          ],
                          { default: undefined },
                        ),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('rating input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                      length: t.Optional(t.Number()),
                      startsAt: t.Optional(t.Unknown()),
                      labels: t.Optional(
                        t.Object({
                          left: t.Optional(t.String()),
                          right: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      customIcon: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          svg: t.Optional(t.String()),
                        }),
                      ),
                      isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                CardsSchema,
                ChoiceInputSchema,
                FileInputSchema,
                PictureChoiceInputSchema,
              ]),
              t.Union([
                CodeSchema,
                RedirectSchema,
                SetVariableSchema,
                TypebotLinkSchema,
                WaitSchema,
                JumpSchema,
                ReturnSchema,
                ConditionSchema,
                AbTestSchema,
                WebhookSchema,
              ]),
              t.Union([
                ChatwootSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Google Analytics'),
                  options: t.Optional(
                    t.Object({
                      trackingId: t.Optional(t.String()),
                      category: t.Optional(t.String()),
                      action: t.Optional(t.String()),
                      label: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                      sendTo: t.Optional(t.String()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('OpenAI'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        task: t.Optional(t.Not(t.Unknown())),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      t.Object({
                        task: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        advancedSettings: t.Optional(
                          t.Object({ temperature: t.Optional(t.Unknown()) }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
                EmailSchema,
                PixelSchema,
                GoogleSheetsSchema,
                MakeComSchema,
                PabblySchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
                  options: t.Optional(
                    t.Object({
                      variablesForTest: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      responseVariableMapping: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            bodyPath: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      isCustomBody: t.Optional(t.Boolean()),
                      isExecutedOnClient: t.Optional(t.Boolean()),
                      webhook: t.Optional(
                        t.Object({
                          queryParams: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          headers: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          method: t.Optional(
                            t.UnionEnum(
                              [
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ],
                              { default: undefined },
                            ),
                          ),
                          url: t.Optional(t.String()),
                          body: t.Optional(t.String()),
                        }),
                      ),
                      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                      proxyCredentialsId: t.Optional(t.String()),
                    }),
                  ),
                }),
                ZapierSchema,
              ]),
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('openai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      AskAssistantSchema,
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Ask Model'),
                        model: t.Optional(t.String()),
                        message: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        responseIdVariableId: t.Optional(t.String()),
                        fileSearchVectorStoreIds: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        fileSearchMaxNumResults: t.Optional(t.Unknown()),
                        fileSearchScoreThreshold: t.Optional(t.Unknown()),
                        webSearchEnabled: t.Optional(t.Boolean()),
                        codeInterpreterEnabled: t.Optional(t.Boolean()),
                        functions: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create speech'),
                        model: t.Optional(t.String()),
                        input: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        voice: t.Optional(
                          t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                            default: undefined,
                          }),
                        ),
                        saveUrlInVariableId: t.Optional(t.String()),
                      }),
                      CreateTranscriptionSchema,
                    ]),
                  ),
                }),
                CalComSchema,
                ChatNodeSchema,
                QrCodeSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('dify-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        query: t.Optional(t.String()),
                        conversationVariableId: t.Optional(t.String()),
                        user: t.Optional(t.String()),
                        inputs: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseMapping: t.Optional(t.Unknown()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('mistral'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('anthropic'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        systemMessage: t.Optional(t.String()),
                        temperature: t.Optional(t.Unknown()),
                        maxTokens: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('together-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('open-router'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('groq'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('perplexity'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('deepseek'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('blink'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      GetUsersSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Send Feed Event'),
                        categoryId: t.Optional(t.String()),
                        ribbonColor: t.Optional(t.String()),
                        sections: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        allowComments: t.Optional(t.Boolean()),
                        allowReactions: t.Optional(t.Boolean()),
                        userIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        groupIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        pushNotification: t.Optional(
                          t.Object({
                            title: t.Optional(t.Unknown()),
                            text: t.Optional(t.Unknown()),
                          }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      SendChatMessageSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Redirect'),
                        url: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                }),
                GmailSchema,
              ]),
            ]),
          ),
        }),
      ),
      edges: t.Array(
        t.Object({
          id: t.String(),
          from: t.Union([
            t.Object({
              blockId: t.String(),
              itemId: t.Optional(t.String()),
              pathId: t.Optional(t.String()),
            }),
            t.Object({ eventId: t.String() }),
          ]),
          to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
        }),
      ),
      variables: t.Array(
        t.Object({
          id: t.String(),
          name: t.String(),
          isSessionVariable: t.Optional(t.Boolean()),
          value: t.Optional(
            t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
          ),
        }),
      ),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
      settings: t.Object({
        general: t.Optional(
          t.Object({
            isBrandingEnabled: t.Optional(t.Boolean()),
            isTypingEmulationEnabled: t.Optional(t.Boolean()),
            isInputPrefillEnabled: t.Optional(t.Boolean()),
            isHideQueryParamsEnabled: t.Optional(t.Boolean()),
            isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
            rememberUser: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
              }),
            ),
            systemMessages: t.Optional(
              t.Object({
                invalidMessage: t.Optional(t.String()),
                botClosed: t.Optional(t.String()),
                networkErrorTitle: t.Optional(t.String()),
                networkErrorMessage: t.Optional(t.String()),
                popupBlockedTitle: t.Optional(t.String()),
                popupBlockedDescription: t.Optional(t.String()),
                popupBlockedButtonLabel: t.Optional(t.String()),
                fileUploadError: t.Optional(t.String()),
                fileUploadSizeError: t.Optional(t.String()),
                whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        typingEmulation: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            speed: t.Optional(t.Number()),
            maxDelay: t.Optional(t.Number()),
            delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
            isDisabledOnFirstMessage: t.Optional(t.Boolean()),
          }),
        ),
        metadata: t.Optional(
          t.Object({
            title: t.Optional(t.String()),
            description: t.Optional(t.String()),
            imageUrl: t.Optional(t.String()),
            favIconUrl: t.Optional(t.String()),
            customHeadCode: t.Optional(t.String()),
            googleTagManagerId: t.Optional(t.String()),
            allowIndexing: t.Optional(t.Boolean()),
          }),
        ),
        whatsApp: t.Optional(t.Unknown()),
        publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
        security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
      }),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      icon: t.Union([t.String(), t.Null()]),
      folderId: t.Union([t.String(), t.Null()]),
      publicId: t.Union([t.String(), t.Null()]),
      customDomain: t.Union([t.String(), t.Null()]),
      workspaceId: t.String({ minLength: 1 }),
      resultsTablePreferences: t.Union([
        t.Object({
          columnsOrder: t.Array(t.String()),
          columnsVisibility: t.Record(t.String(), t.Boolean()),
          columnsWidth: t.Record(t.String(), t.Number()),
        }),
        t.Null(),
      ]),
      isArchived: t.Boolean(),
      isClosed: t.Boolean(),
      whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
      riskLevel: t.Union([t.Number(), t.Null()]),
      spaceId: t.Union([t.String(), t.Null()]),
    }),
  }),
  typebotCreateTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotCreateTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotCreateTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotCreateTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotCreateTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotGetTypebotQuery: t.Object({
    migrateToLatestVersion: t.Optional(
      t.Boolean({
        description: 'If enabled, the typebot will be converted to the latest schema version',
        default: false,
      }),
    ),
  }),
  typebotGetTypebotResponse200: t.Object({
    typebot: t.Union([
      t.Object({
        version: t.UnionEnum(['6', '6.1'], { default: undefined }),
        id: t.String(),
        name: t.String(),
        events: t.Tuple([
          t.Object({
            id: t.String(),
            outgoingEdgeId: t.Optional(t.String()),
            graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
            type: t.Literal('start'),
          }),
        ]),
        groups: t.Array(
          t.Object({
            id: t.String(),
            title: t.String(),
            graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
            blocks: t.Array(
              t.Union([
                StartSchema,
                t.Union([
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('text'),
                    content: t.Optional(
                      t.Object({
                        html: t.Optional(t.String()),
                        richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        plainText: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  ImageSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('video'),
                    content: t.Optional(
                      t.Object({
                        url: t.Optional(t.String()),
                        id: t.Optional(t.String()),
                        type: t.Optional(
                          t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                            default: undefined,
                          }),
                        ),
                        height: t.Optional(t.Unknown()),
                        aspectRatio: t.Optional(t.String()),
                        maxWidth: t.Optional(t.String()),
                        queryParamsStr: t.Optional(t.String()),
                        areControlsDisplayed: t.Optional(t.Boolean()),
                        isAutoplayEnabled: t.Optional(t.Boolean()),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('embed'),
                    content: t.Optional(
                      t.Object({
                        url: t.Optional(t.String()),
                        height: t.Optional(t.Unknown()),
                        waitForEvent: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            name: t.Optional(t.Unknown()),
                            saveDataInVariableId: t.Optional(t.Unknown()),
                          }),
                        ),
                      }),
                    ),
                  }),
                  AudioSchema,
                ]),
                t.Union([
                  TextInputSchema,
                  EmailInputSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('number input'),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        labels: t.Optional(
                          t.Object({
                            placeholder: t.Optional(t.Unknown()),
                            button: t.Optional(t.Unknown()),
                          }),
                        ),
                        min: t.Optional(t.Unknown()),
                        max: t.Optional(t.Unknown()),
                        step: t.Optional(t.Unknown()),
                        locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                        style: t.Optional(
                          t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                            default: undefined,
                          }),
                        ),
                        currency: t.Optional(t.String()),
                        unit: t.Optional(
                          t.UnionEnum(
                            [
                              'acre',
                              'bit',
                              'byte',
                              'celsius',
                              'centimeter',
                              'day',
                              'degree',
                              'fahrenheit',
                              'fluid-ounce',
                              'foot',
                              'gallon',
                              'gigabit',
                              'gigabyte',
                              'gram',
                              'hectare',
                              'hour',
                              'inch',
                              'kilobit',
                              'kilobyte',
                              'kilogram',
                              'kilometer',
                              'liter',
                              'megabit',
                              'megabyte',
                              'meter',
                              'microsecond',
                              'mile',
                              'mile-scandinavian',
                              'milliliter',
                              'millimeter',
                              'millisecond',
                              'minute',
                              'month',
                              'nanosecond',
                              'ounce',
                              'percent',
                              'petabyte',
                              'pound',
                              'second',
                              'stone',
                              'terabit',
                              'terabyte',
                              'week',
                              'yard',
                              'year',
                            ],
                            { default: undefined },
                          ),
                        ),
                      }),
                    ),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('rating input'),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        buttonType: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                        length: t.Optional(t.Number()),
                        startsAt: t.Optional(t.Unknown()),
                        labels: t.Optional(
                          t.Object({
                            left: t.Optional(t.Unknown()),
                            right: t.Optional(t.Unknown()),
                            button: t.Optional(t.Unknown()),
                          }),
                        ),
                        customIcon: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            svg: t.Optional(t.Unknown()),
                          }),
                        ),
                        isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                      }),
                    ),
                  }),
                  CardsSchema,
                  ChoiceInputSchema,
                  FileInputSchema,
                  PictureChoiceInputSchema,
                ]),
                t.Union([
                  CodeSchema,
                  RedirectSchema,
                  SetVariableSchema,
                  TypebotLinkSchema,
                  WaitSchema,
                  JumpSchema,
                  ReturnSchema,
                  ConditionSchema,
                  AbTestSchema,
                  WebhookSchema,
                ]),
                t.Union([
                  ChatwootSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Google Analytics'),
                    options: t.Optional(
                      t.Object({
                        trackingId: t.Optional(t.String()),
                        category: t.Optional(t.String()),
                        action: t.Optional(t.String()),
                        label: t.Optional(t.String()),
                        value: t.Optional(t.Unknown()),
                        sendTo: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('OpenAI'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          task: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          task: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          advancedSettings: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                        }),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ]),
                    ),
                  }),
                  EmailSchema,
                  PixelSchema,
                  GoogleSheetsSchema,
                  MakeComSchema,
                  PabblySchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Webhook', {
                      description: 'Legacy name for HTTP Request block',
                    }),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseVariableMapping: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            queryParams: t.Optional(t.Unknown()),
                            headers: t.Optional(t.Unknown()),
                            method: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                            body: t.Optional(t.Unknown()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  ZapierSchema,
                ]),
                t.Union([
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('openai'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        AskAssistantSchema,
                        t.Object({
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          message: t.Optional(t.Unknown()),
                          instructions: t.Optional(t.Unknown()),
                          responseIdVariableId: t.Optional(t.Unknown()),
                          fileSearchVectorStoreIds: t.Optional(t.Unknown()),
                          fileSearchMaxNumResults: t.Optional(t.Unknown()),
                          fileSearchScoreThreshold: t.Optional(t.Unknown()),
                          webSearchEnabled: t.Optional(t.Unknown()),
                          codeInterpreterEnabled: t.Optional(t.Unknown()),
                          functions: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          prompt: t.Optional(t.Unknown()),
                          variablesToExtract: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          input: t.Optional(t.Unknown()),
                          instructions: t.Optional(t.Unknown()),
                          voice: t.Optional(t.Unknown()),
                          saveUrlInVariableId: t.Optional(t.Unknown()),
                        }),
                        CreateTranscriptionSchema,
                      ]),
                    ),
                  }),
                  CalComSchema,
                  ChatNodeSchema,
                  QrCodeSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('dify-ai'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          query: t.Optional(t.Unknown()),
                          conversationVariableId: t.Optional(t.Unknown()),
                          user: t.Optional(t.Unknown()),
                          inputs: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        QueryKnowledgeBaseSchema,
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('mistral'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          prompt: t.Optional(t.Unknown()),
                          variablesToExtract: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  ElevenlabsSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('anthropic'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          systemMessage: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          maxTokens: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          prompt: t.Optional(t.Unknown()),
                          variablesToExtract: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('together-ai'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('open-router'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  NocodbSchema,
                  SegmentSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('groq'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  ZendeskSchema,
                  PosthogSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('perplexity'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('deepseek'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          tools: t.Optional(t.Unknown()),
                          temperature: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('blink'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                        GetUsersSchema,
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          categoryId: t.Optional(t.Unknown()),
                          ribbonColor: t.Optional(t.Unknown()),
                          sections: t.Optional(t.Unknown()),
                          allowComments: t.Optional(t.Unknown()),
                          allowReactions: t.Optional(t.Unknown()),
                          userIds: t.Optional(t.Unknown()),
                          groupIds: t.Optional(t.Unknown()),
                          pushNotification: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                        }),
                        SendChatMessageSchema,
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          url: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  GmailSchema,
                ]),
              ]),
            ),
          }),
        ),
        edges: t.Array(
          t.Object({
            id: t.String(),
            from: t.Union([
              t.Object({
                blockId: t.String(),
                itemId: t.Optional(t.String()),
                pathId: t.Optional(t.String()),
              }),
              t.Object({ eventId: t.String() }),
            ]),
            to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
          }),
        ),
        variables: t.Array(
          t.Object({
            id: t.String(),
            name: t.String(),
            isSessionVariable: t.Optional(t.Boolean()),
            value: t.Optional(
              t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
            ),
          }),
        ),
        theme: t.Object({
          general: t.Optional(
            t.Object({
              font: t.Optional(
                t.Union([
                  t.String(),
                  t.Union([
                    GoogleSchema,
                    t.Object({
                      type: t.Literal('Custom'),
                      family: t.Optional(t.String()),
                      css: t.Optional(t.String()),
                      url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                    }),
                  ]),
                ]),
              ),
              background: t.Optional(
                t.Object({
                  type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                  content: t.Optional(t.String()),
                }),
              ),
              progressBar: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  color: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                  thickness: t.Optional(t.Number()),
                  position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
                }),
              ),
            }),
          ),
          chat: t.Optional(
            t.Object({
              container: t.Optional(
                t.Object({
                  maxWidth: t.Optional(t.String()),
                  maxHeight: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              hostAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              guestAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              hostBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              guestBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              buttons: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              inputs: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                  placeholderColor: t.Optional(t.String()),
                }),
              ),
              roundness: t.Optional(
                t.UnionEnum(['none', 'medium', 'large'], {
                  description: 'Deprecated, use `container.border.roundeness` instead',
                  default: undefined,
                }),
              ),
              buttonsInput: t.Optional(
                t.Object({
                  layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                }),
              ),
            }),
          ),
          customCss: t.Optional(t.String()),
        }),
        selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
        settings: t.Object({
          general: t.Optional(
            t.Object({
              isBrandingEnabled: t.Optional(t.Boolean()),
              isTypingEmulationEnabled: t.Optional(t.Boolean()),
              isInputPrefillEnabled: t.Optional(t.Boolean()),
              isHideQueryParamsEnabled: t.Optional(t.Boolean()),
              isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
              rememberUser: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                }),
              ),
              systemMessages: t.Optional(
                t.Object({
                  invalidMessage: t.Optional(t.String()),
                  botClosed: t.Optional(t.String()),
                  networkErrorTitle: t.Optional(t.String()),
                  networkErrorMessage: t.Optional(t.String()),
                  popupBlockedTitle: t.Optional(t.String()),
                  popupBlockedDescription: t.Optional(t.String()),
                  popupBlockedButtonLabel: t.Optional(t.String()),
                  fileUploadError: t.Optional(t.String()),
                  fileUploadSizeError: t.Optional(t.String()),
                  whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          typingEmulation: t.Optional(
            t.Object({
              enabled: t.Optional(t.Boolean()),
              speed: t.Optional(t.Number()),
              maxDelay: t.Optional(t.Number()),
              delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
              isDisabledOnFirstMessage: t.Optional(t.Boolean()),
            }),
          ),
          metadata: t.Optional(
            t.Object({
              title: t.Optional(t.String()),
              description: t.Optional(t.String()),
              imageUrl: t.Optional(t.String()),
              favIconUrl: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
              googleTagManagerId: t.Optional(t.String()),
              allowIndexing: t.Optional(t.Boolean()),
            }),
          ),
          whatsApp: t.Optional(t.Unknown()),
          publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
          security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
        }),
        createdAt: t.Date(),
        updatedAt: t.Date(),
        icon: t.Union([t.String(), t.Null()]),
        folderId: t.Union([t.String(), t.Null()]),
        publicId: t.Union([t.String(), t.Null()]),
        customDomain: t.Union([t.String(), t.Null()]),
        workspaceId: t.String({ minLength: 1 }),
        resultsTablePreferences: t.Union([
          t.Object({
            columnsOrder: t.Array(t.String()),
            columnsVisibility: t.Record(t.String(), t.Boolean()),
            columnsWidth: t.Record(t.String(), t.Number()),
          }),
          t.Null(),
        ]),
        isArchived: t.Boolean(),
        isClosed: t.Boolean(),
        whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
        riskLevel: t.Union([t.Number(), t.Null()]),
        spaceId: t.Union([t.String(), t.Null()]),
      }),
      t.Object({
        version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
        id: t.String(),
        name: t.String(),
        events: t.Null(),
        groups: t.Array(
          t.Object({
            id: t.String(),
            title: t.String(),
            graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
            blocks: t.Array(
              t.Union([
                StartSchema,
                t.Union([
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('text'),
                    content: t.Optional(
                      t.Object({
                        html: t.Optional(t.String()),
                        richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        plainText: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  ImageSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('video'),
                    content: t.Optional(
                      t.Object({
                        url: t.Optional(t.String()),
                        id: t.Optional(t.String()),
                        type: t.Optional(
                          t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                            default: undefined,
                          }),
                        ),
                        height: t.Optional(t.Unknown()),
                        aspectRatio: t.Optional(t.String()),
                        maxWidth: t.Optional(t.String()),
                        queryParamsStr: t.Optional(t.String()),
                        areControlsDisplayed: t.Optional(t.Boolean()),
                        isAutoplayEnabled: t.Optional(t.Boolean()),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('embed'),
                    content: t.Optional(
                      t.Object({
                        url: t.Optional(t.String()),
                        height: t.Optional(t.Unknown()),
                        waitForEvent: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            name: t.Optional(t.Unknown()),
                            saveDataInVariableId: t.Optional(t.Unknown()),
                          }),
                        ),
                      }),
                    ),
                  }),
                  AudioSchema,
                ]),
                t.Union([
                  TextInputSchema,
                  EmailInputSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('number input'),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        labels: t.Optional(
                          t.Object({
                            placeholder: t.Optional(t.Unknown()),
                            button: t.Optional(t.Unknown()),
                          }),
                        ),
                        min: t.Optional(t.Unknown()),
                        max: t.Optional(t.Unknown()),
                        step: t.Optional(t.Unknown()),
                        locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                        style: t.Optional(
                          t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                            default: undefined,
                          }),
                        ),
                        currency: t.Optional(t.String()),
                        unit: t.Optional(
                          t.UnionEnum(
                            [
                              'acre',
                              'bit',
                              'byte',
                              'celsius',
                              'centimeter',
                              'day',
                              'degree',
                              'fahrenheit',
                              'fluid-ounce',
                              'foot',
                              'gallon',
                              'gigabit',
                              'gigabyte',
                              'gram',
                              'hectare',
                              'hour',
                              'inch',
                              'kilobit',
                              'kilobyte',
                              'kilogram',
                              'kilometer',
                              'liter',
                              'megabit',
                              'megabyte',
                              'meter',
                              'microsecond',
                              'mile',
                              'mile-scandinavian',
                              'milliliter',
                              'millimeter',
                              'millisecond',
                              'minute',
                              'month',
                              'nanosecond',
                              'ounce',
                              'percent',
                              'petabyte',
                              'pound',
                              'second',
                              'stone',
                              'terabit',
                              'terabyte',
                              'week',
                              'yard',
                              'year',
                            ],
                            { default: undefined },
                          ),
                        ),
                      }),
                    ),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('rating input'),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        buttonType: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                        length: t.Optional(t.Number()),
                        startsAt: t.Optional(t.Unknown()),
                        labels: t.Optional(
                          t.Object({
                            left: t.Optional(t.Unknown()),
                            right: t.Optional(t.Unknown()),
                            button: t.Optional(t.Unknown()),
                          }),
                        ),
                        customIcon: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            svg: t.Optional(t.Unknown()),
                          }),
                        ),
                        isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                      }),
                    ),
                  }),
                  CardsSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('choice input'),
                    items: t.Array(
                      t.Object({
                        id: t.Optional(t.Unknown()),
                        blockId: t.Optional(t.Unknown()),
                        outgoingEdgeId: t.Optional(t.Unknown()),
                        content: t.Optional(t.Unknown()),
                        value: t.Optional(t.Unknown()),
                        displayCondition: t.Optional(t.Unknown()),
                      }),
                    ),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        isMultipleChoice: t.Optional(t.Boolean()),
                        buttonLabel: t.Optional(t.String()),
                        dynamicVariableId: t.Optional(t.String()),
                        isSearchable: t.Optional(t.Boolean()),
                        searchInputPlaceholder: t.Optional(t.String()),
                        areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('file input'),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        isRequired: t.Optional(t.Boolean()),
                        isMultipleAllowed: t.Optional(t.Boolean()),
                        labels: t.Optional(
                          t.Object({
                            placeholder: t.Optional(t.Unknown()),
                            button: t.Optional(t.Unknown()),
                            clear: t.Optional(t.Unknown()),
                            skip: t.Optional(t.Unknown()),
                            success: t.Optional(t.Unknown()),
                          }),
                        ),
                        allowedFileTypes: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            types: t.Optional(t.Unknown()),
                          }),
                        ),
                        capture: t.Optional(
                          t.UnionEnum(['environment', 'user'], { default: undefined }),
                        ),
                        sizeLimit: t.Optional(t.Number()),
                        visibility: t.Optional(
                          t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                        ),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('picture choice input'),
                    items: t.Array(
                      t.Object({
                        id: t.Optional(t.Unknown()),
                        blockId: t.Optional(t.Unknown()),
                        outgoingEdgeId: t.Optional(t.Unknown()),
                        pictureSrc: t.Optional(t.Unknown()),
                        title: t.Optional(t.Unknown()),
                        description: t.Optional(t.Unknown()),
                        value: t.Optional(t.Unknown()),
                        displayCondition: t.Optional(t.Unknown()),
                      }),
                    ),
                    options: t.Optional(
                      t.Object({
                        variableId: t.Optional(t.String()),
                        isMultipleChoice: t.Optional(t.Boolean()),
                        isSearchable: t.Optional(t.Boolean()),
                        buttonLabel: t.Optional(t.String()),
                        searchInputPlaceholder: t.Optional(t.String()),
                        dynamicItems: t.Optional(
                          t.Object({
                            isEnabled: t.Optional(t.Unknown()),
                            titlesVariableId: t.Optional(t.Unknown()),
                            descriptionsVariableId: t.Optional(t.Unknown()),
                            pictureSrcsVariableId: t.Optional(t.Unknown()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ]),
                t.Union([
                  CodeSchema,
                  RedirectSchema,
                  SetVariableSchema,
                  TypebotLinkSchema,
                  WaitSchema,
                  JumpSchema,
                  ReturnSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Condition'),
                    items: t.Array(
                      t.Object({
                        id: t.Optional(t.Unknown()),
                        blockId: t.Optional(t.Unknown()),
                        outgoingEdgeId: t.Optional(t.Unknown()),
                        content: t.Optional(t.Unknown()),
                      }),
                    ),
                    options: t.Optional(t.Not(t.Unknown())),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('AB test'),
                    items: t.Tuple([
                      t.Object({
                        id: t.Optional(t.Unknown()),
                        blockId: t.Optional(t.Unknown()),
                        outgoingEdgeId: t.Optional(t.Unknown()),
                        path: t.Optional(t.Unknown()),
                      }),
                      t.Object({
                        id: t.Optional(t.Unknown()),
                        blockId: t.Optional(t.Unknown()),
                        outgoingEdgeId: t.Optional(t.Unknown()),
                        path: t.Optional(t.Unknown()),
                      }),
                    ]),
                    options: t.Optional(
                      t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
                    ),
                  }),
                ]),
                t.Union([
                  ChatwootSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Google Analytics'),
                    options: t.Optional(
                      t.Object({
                        trackingId: t.Optional(t.String()),
                        category: t.Optional(t.String()),
                        action: t.Optional(t.String()),
                        label: t.Optional(t.String()),
                        value: t.Optional(t.Unknown()),
                        sendTo: t.Optional(t.String()),
                      }),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('OpenAI'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          task: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          task: t.Optional(t.Unknown()),
                          model: t.Optional(t.Unknown()),
                          messages: t.Optional(t.Unknown()),
                          advancedSettings: t.Optional(t.Unknown()),
                          responseMapping: t.Optional(t.Unknown()),
                          credentialsId: t.Optional(t.Unknown()),
                          baseUrl: t.Optional(t.Unknown()),
                          apiVersion: t.Optional(t.Unknown()),
                        }),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ]),
                    ),
                  }),
                  EmailSchema,
                  PixelSchema,
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Google Sheets'),
                    options: t.Optional(
                      t.Union([
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          sheetId: t.Optional(t.Unknown()),
                          spreadsheetId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          referenceCell: t.Optional(t.Unknown()),
                          filter: t.Optional(t.Unknown()),
                          cellsToExtract: t.Optional(t.Unknown()),
                          totalRowsToExtract: t.Optional(t.Unknown()),
                        }),
                        InsertARowSchema,
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          sheetId: t.Optional(t.Unknown()),
                          spreadsheetId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                          cellsToUpsert: t.Optional(t.Unknown()),
                          referenceCell: t.Optional(t.Unknown()),
                          filter: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          credentialsId: t.Optional(t.Unknown()),
                          sheetId: t.Optional(t.Unknown()),
                          spreadsheetId: t.Optional(t.Unknown()),
                          action: t.Optional(t.Unknown()),
                        }),
                      ]),
                    ),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Make.com'),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseVariableMapping: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            queryParams: t.Optional(t.Unknown()),
                            headers: t.Optional(t.Unknown()),
                            method: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                            body: t.Optional(t.Unknown()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                    webhookId: t.Optional(t.String()),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Pabbly'),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseVariableMapping: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            queryParams: t.Optional(t.Unknown()),
                            headers: t.Optional(t.Unknown()),
                            method: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                            body: t.Optional(t.Unknown()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                    webhookId: t.Optional(t.String()),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Webhook', {
                      description: 'Legacy name for HTTP Request block',
                    }),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseVariableMapping: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            queryParams: t.Optional(t.Unknown()),
                            headers: t.Optional(t.Unknown()),
                            method: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                            body: t.Optional(t.Unknown()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                    webhookId: t.Optional(t.String()),
                  }),
                  t.Object({
                    id: t.String(),
                    outgoingEdgeId: t.Optional(t.String()),
                    type: t.Literal('Zapier'),
                    options: t.Optional(
                      t.Object({
                        variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseVariableMapping: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        isCustomBody: t.Optional(t.Boolean()),
                        isExecutedOnClient: t.Optional(t.Boolean()),
                        webhook: t.Optional(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            queryParams: t.Optional(t.Unknown()),
                            headers: t.Optional(t.Unknown()),
                            method: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                            body: t.Optional(t.Unknown()),
                          }),
                        ),
                        timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                        proxyCredentialsId: t.Optional(t.String()),
                      }),
                    ),
                    webhookId: t.Optional(t.String()),
                  }),
                ]),
              ]),
            ),
          }),
        ),
        edges: t.Array(
          t.Object({
            id: t.String(),
            from: t.Union([
              t.Object({
                blockId: t.String(),
                itemId: t.Optional(t.String()),
                pathId: t.Optional(t.String()),
              }),
              t.Object({ eventId: t.String() }),
            ]),
            to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
          }),
        ),
        variables: t.Array(
          t.Object({
            id: t.String(),
            name: t.String(),
            isSessionVariable: t.Optional(t.Boolean()),
            value: t.Optional(
              t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
            ),
          }),
        ),
        theme: t.Object({
          general: t.Optional(
            t.Object({
              font: t.Optional(
                t.Union([
                  t.String(),
                  t.Union([
                    GoogleSchema,
                    t.Object({
                      type: t.Literal('Custom'),
                      family: t.Optional(t.String()),
                      css: t.Optional(t.String()),
                      url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                    }),
                  ]),
                ]),
              ),
              background: t.Optional(
                t.Object({
                  type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                  content: t.Optional(t.String()),
                }),
              ),
              progressBar: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  color: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                  thickness: t.Optional(t.Number()),
                  position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
                }),
              ),
            }),
          ),
          chat: t.Optional(
            t.Object({
              container: t.Optional(
                t.Object({
                  maxWidth: t.Optional(t.String()),
                  maxHeight: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              hostAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              guestAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              hostBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              guestBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              buttons: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              inputs: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                  placeholderColor: t.Optional(t.String()),
                }),
              ),
              roundness: t.Optional(
                t.UnionEnum(['none', 'medium', 'large'], {
                  description: 'Deprecated, use `container.border.roundeness` instead',
                  default: undefined,
                }),
              ),
              buttonsInput: t.Optional(
                t.Object({
                  layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                }),
              ),
            }),
          ),
          customCss: t.Optional(t.String()),
        }),
        selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
        settings: t.Object({
          general: t.Optional(
            t.Object({
              isBrandingEnabled: t.Optional(t.Boolean()),
              isTypingEmulationEnabled: t.Optional(t.Boolean()),
              isInputPrefillEnabled: t.Optional(t.Boolean()),
              isHideQueryParamsEnabled: t.Optional(t.Boolean()),
              isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
              rememberUser: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                }),
              ),
              systemMessages: t.Optional(
                t.Object({
                  invalidMessage: t.Optional(t.String()),
                  botClosed: t.Optional(t.String()),
                  networkErrorTitle: t.Optional(t.String()),
                  networkErrorMessage: t.Optional(t.String()),
                  popupBlockedTitle: t.Optional(t.String()),
                  popupBlockedDescription: t.Optional(t.String()),
                  popupBlockedButtonLabel: t.Optional(t.String()),
                  fileUploadError: t.Optional(t.String()),
                  fileUploadSizeError: t.Optional(t.String()),
                  whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          typingEmulation: t.Optional(
            t.Object({
              enabled: t.Optional(t.Boolean()),
              speed: t.Optional(t.Number()),
              maxDelay: t.Optional(t.Number()),
              delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
              isDisabledOnFirstMessage: t.Optional(t.Boolean()),
            }),
          ),
          metadata: t.Optional(
            t.Object({
              title: t.Optional(t.String()),
              description: t.Optional(t.String()),
              imageUrl: t.Optional(t.String()),
              favIconUrl: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
              googleTagManagerId: t.Optional(t.String()),
              allowIndexing: t.Optional(t.Boolean()),
            }),
          ),
          whatsApp: t.Optional(t.Unknown()),
          publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
          security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
        }),
        createdAt: t.Date(),
        updatedAt: t.Date(),
        icon: t.Union([t.String(), t.Null()]),
        folderId: t.Union([t.String(), t.Null()]),
        publicId: t.Union([t.String(), t.Null()]),
        customDomain: t.Union([t.String(), t.Null()]),
        workspaceId: t.String({ minLength: 1 }),
        resultsTablePreferences: t.Union([
          t.Object({
            columnsOrder: t.Array(t.String()),
            columnsVisibility: t.Record(t.String(), t.Boolean()),
            columnsWidth: t.Record(t.String(), t.Number()),
          }),
          t.Null(),
        ]),
        isArchived: t.Boolean(),
        isClosed: t.Boolean(),
        whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
        riskLevel: t.Union([t.Number(), t.Null()]),
        spaceId: t.Union([t.String(), t.Null()]),
      }),
    ]),
    currentUserMode: t.UnionEnum(['guest', 'read', 'write'], { default: undefined }),
  }),
  typebotGetTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotDeleteTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotDeleteTypebotResponse200: t.Object({ message: t.Literal('success') }),
  typebotDeleteTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotDeleteTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotDeleteTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotDeleteTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotDeleteTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUpdateTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotUpdateTypebotBody: t.Object({
    typebot: t.Union([
      t.Object({
        version: t.Optional(t.UnionEnum(['6', '6.1'], { default: undefined })),
        name: t.Optional(t.String()),
        icon: t.Optional(t.Union([t.String(), t.Null()])),
        selectedThemeTemplateId: t.Optional(t.Union([t.String(), t.Null()])),
        groups: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    NumberInputSchema,
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    RatingInputSchema,
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    ConditionSchema,
                    AbTestSchema,
                    WebhookSchema,
                  ]),
                  t.Union([
                    ChatwootSchema,
                    GoogleAnalyticsSchema,
                    OpenaiSchema,
                    EmailSchema,
                    PixelSchema,
                    GoogleSheetsSchema,
                    MakeComSchema,
                    PabblySchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('openai'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          AskAssistantSchema,
                          AskModelSchema,
                          GenerateVariablesSchema,
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            input: t.Optional(t.Unknown()),
                            instructions: t.Optional(t.Unknown()),
                            voice: t.Optional(t.Unknown()),
                            saveUrlInVariableId: t.Optional(t.Unknown()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    DifyAiSchema,
                    MistralSchema,
                    ElevenlabsSchema,
                    AnthropicSchema,
                    TogetherAiSchema,
                    OpenRouterSchema,
                    NocodbSchema,
                    SegmentSchema,
                    GroqSchema,
                    ZendeskSchema,
                    PosthogSchema,
                    PerplexitySchema,
                    DeepseekSchema,
                    BlinkSchema,
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
        ),
        theme: t.Optional(
          t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
        ),
        settings: t.Optional(
          t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                startCondition: t.Optional(
                  t.Object({
                    logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                    comparisons: t.Array(
                      t.Object({
                        id: t.String(),
                        comparisonOperator: t.Optional(
                          t.UnionEnum(
                            [
                              'Equal to',
                              'Not equal',
                              'Contains',
                              'Does not contain',
                              'Greater than',
                              'Greater or equal to',
                              'Less than',
                              'Less or equal to',
                              'Is set',
                              'Is empty',
                              'Starts with',
                              'Ends with',
                              'Matches regex',
                              'Does not match regex',
                            ],
                            { default: undefined },
                          ),
                        ),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  }),
                ),
                sessionExpiryTimeout: t.Optional(
                  t.Number({
                    minimum: 0.01,
                    maximum: 48,
                    description: 'Expiration delay in hours after latest interaction',
                  }),
                ),
                errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
                isWebhookForwardingEnabled: t.Optional(t.Boolean()),
                webhookForwardingEventTypes: t.Optional(
                  t.Array(
                    t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], {
                      default: undefined,
                    }),
                  ),
                ),
              }),
            ),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
        ),
        folderId: t.Optional(t.Union([t.String(), t.Null()])),
        variables: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
        ),
        edges: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
        ),
        resultsTablePreferences: t.Optional(
          t.Union([
            t.Object({
              columnsOrder: t.Array(t.String()),
              columnsVisibility: t.Record(t.String(), t.Boolean()),
              columnsWidth: t.Record(t.String(), t.Number()),
            }),
            t.Null(),
          ]),
        ),
        publicId: t.Optional(t.Union([t.String(), t.Null()])),
        customDomain: t.Optional(t.Union([t.String(), t.Null()])),
        isClosed: t.Optional(t.Boolean()),
        whatsAppCredentialsId: t.Optional(t.Union([t.String(), t.Null()])),
        riskLevel: t.Optional(t.Union([t.Number(), t.Null()])),
        events: t.Optional(
          t.Tuple([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              type: t.Literal('start'),
            }),
          ]),
        ),
        updatedAt: t.Optional(t.Date()),
        spaceId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
      t.Object({
        version: t.Optional(t.UnionEnum(['3', '4', '5'], { default: undefined })),
        name: t.Optional(t.String()),
        icon: t.Optional(t.Union([t.String(), t.Null()])),
        selectedThemeTemplateId: t.Optional(t.Union([t.String(), t.Null()])),
        groups: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    NumberInputSchema,
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    RatingInputSchema,
                    CardsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          dynamicVariableId: t.Optional(t.String()),
                          isSearchable: t.Optional(t.Boolean()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('file input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isRequired: t.Optional(t.Boolean()),
                          isMultipleAllowed: t.Optional(t.Boolean()),
                          labels: t.Optional(
                            t.Object({
                              placeholder: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                              clear: t.Optional(t.Unknown()),
                              skip: t.Optional(t.Unknown()),
                              success: t.Optional(t.Unknown()),
                            }),
                          ),
                          allowedFileTypes: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              types: t.Optional(t.Unknown()),
                            }),
                          ),
                          capture: t.Optional(
                            t.UnionEnum(['environment', 'user'], { default: undefined }),
                          ),
                          sizeLimit: t.Optional(t.Number()),
                          visibility: t.Optional(
                            t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                          ),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('picture choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          pictureSrc: t.Optional(t.Unknown()),
                          title: t.Optional(t.Unknown()),
                          description: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          isSearchable: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          dynamicItems: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              titlesVariableId: t.Optional(t.Unknown()),
                              descriptionsVariableId: t.Optional(t.Unknown()),
                              pictureSrcsVariableId: t.Optional(t.Unknown()),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Condition'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(t.Not(t.Unknown())),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('AB test'),
                      items: t.Tuple([
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                      ]),
                      options: t.Optional(
                        t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
                      ),
                    }),
                  ]),
                  t.Union([
                    ChatwootSchema,
                    GoogleAnalyticsSchema,
                    OpenaiSchema,
                    EmailSchema,
                    PixelSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Sheets'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                            cellsToExtract: t.Optional(t.Unknown()),
                            totalRowsToExtract: t.Optional(t.Unknown()),
                          }),
                          InsertARowSchema,
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            cellsToUpsert: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Make.com'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Pabbly'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Zapier'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                  ]),
                ]),
              ),
            }),
          ),
        ),
        theme: t.Optional(
          t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
        ),
        settings: t.Optional(
          t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                startCondition: t.Optional(
                  t.Object({
                    logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                    comparisons: t.Array(
                      t.Object({
                        id: t.String(),
                        comparisonOperator: t.Optional(
                          t.UnionEnum(
                            [
                              'Equal to',
                              'Not equal',
                              'Contains',
                              'Does not contain',
                              'Greater than',
                              'Greater or equal to',
                              'Less than',
                              'Less or equal to',
                              'Is set',
                              'Is empty',
                              'Starts with',
                              'Ends with',
                              'Matches regex',
                              'Does not match regex',
                            ],
                            { default: undefined },
                          ),
                        ),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  }),
                ),
                sessionExpiryTimeout: t.Optional(
                  t.Number({
                    minimum: 0.01,
                    maximum: 48,
                    description: 'Expiration delay in hours after latest interaction',
                  }),
                ),
                errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
                isWebhookForwardingEnabled: t.Optional(t.Boolean()),
                webhookForwardingEventTypes: t.Optional(
                  t.Array(
                    t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], {
                      default: undefined,
                    }),
                  ),
                ),
              }),
            ),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
        ),
        folderId: t.Optional(t.Union([t.String(), t.Null()])),
        variables: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
        ),
        edges: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
        ),
        resultsTablePreferences: t.Optional(
          t.Union([
            t.Object({
              columnsOrder: t.Array(t.String()),
              columnsVisibility: t.Record(t.String(), t.Boolean()),
              columnsWidth: t.Record(t.String(), t.Number()),
            }),
            t.Null(),
          ]),
        ),
        publicId: t.Optional(t.Union([t.String(), t.Null()])),
        customDomain: t.Optional(t.Union([t.String(), t.Null()])),
        isClosed: t.Optional(t.Boolean()),
        whatsAppCredentialsId: t.Optional(t.Union([t.String(), t.Null()])),
        riskLevel: t.Optional(t.Union([t.Number(), t.Null()])),
        events: t.Optional(t.Null()),
        updatedAt: t.Optional(t.Date()),
        spaceId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ]),
    overwrite: t.Optional(
      t.Boolean({
        description:
          'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
      }),
    ),
  }),
  typebotUpdateTypebotResponse200: t.Object({
    typebot: t.Object({
      version: t.UnionEnum(['6', '6.1'], { default: undefined }),
      id: t.String(),
      name: t.String(),
      events: t.Tuple([
        t.Object({
          id: t.String(),
          outgoingEdgeId: t.Optional(t.String()),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          type: t.Literal('start'),
        }),
      ]),
      groups: t.Array(
        t.Object({
          id: t.String(),
          title: t.String(),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          blocks: t.Array(
            t.Union([
              StartSchema,
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('text'),
                  content: t.Optional(
                    t.Object({
                      html: t.Optional(t.String()),
                      richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      plainText: t.Optional(t.String()),
                    }),
                  ),
                }),
                ImageSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('video'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      id: t.Optional(t.String()),
                      type: t.Optional(
                        t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                          default: undefined,
                        }),
                      ),
                      height: t.Optional(t.Unknown()),
                      aspectRatio: t.Optional(t.String()),
                      maxWidth: t.Optional(t.String()),
                      queryParamsStr: t.Optional(t.String()),
                      areControlsDisplayed: t.Optional(t.Boolean()),
                      isAutoplayEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('embed'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      height: t.Optional(t.Unknown()),
                      waitForEvent: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          name: t.Optional(t.String()),
                          saveDataInVariableId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                }),
                AudioSchema,
              ]),
              t.Union([
                TextInputSchema,
                EmailInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('number input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      labels: t.Optional(
                        t.Object({
                          placeholder: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      min: t.Optional(t.Unknown()),
                      max: t.Optional(t.Unknown()),
                      step: t.Optional(t.Unknown()),
                      locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                      style: t.Optional(
                        t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                          default: undefined,
                        }),
                      ),
                      currency: t.Optional(t.String()),
                      unit: t.Optional(
                        t.UnionEnum(
                          [
                            'acre',
                            'bit',
                            'byte',
                            'celsius',
                            'centimeter',
                            'day',
                            'degree',
                            'fahrenheit',
                            'fluid-ounce',
                            'foot',
                            'gallon',
                            'gigabit',
                            'gigabyte',
                            'gram',
                            'hectare',
                            'hour',
                            'inch',
                            'kilobit',
                            'kilobyte',
                            'kilogram',
                            'kilometer',
                            'liter',
                            'megabit',
                            'megabyte',
                            'meter',
                            'microsecond',
                            'mile',
                            'mile-scandinavian',
                            'milliliter',
                            'millimeter',
                            'millisecond',
                            'minute',
                            'month',
                            'nanosecond',
                            'ounce',
                            'percent',
                            'petabyte',
                            'pound',
                            'second',
                            'stone',
                            'terabit',
                            'terabyte',
                            'week',
                            'yard',
                            'year',
                          ],
                          { default: undefined },
                        ),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('rating input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                      length: t.Optional(t.Number()),
                      startsAt: t.Optional(t.Unknown()),
                      labels: t.Optional(
                        t.Object({
                          left: t.Optional(t.String()),
                          right: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      customIcon: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          svg: t.Optional(t.String()),
                        }),
                      ),
                      isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                CardsSchema,
                ChoiceInputSchema,
                FileInputSchema,
                PictureChoiceInputSchema,
              ]),
              t.Union([
                CodeSchema,
                RedirectSchema,
                SetVariableSchema,
                TypebotLinkSchema,
                WaitSchema,
                JumpSchema,
                ReturnSchema,
                ConditionSchema,
                AbTestSchema,
                WebhookSchema,
              ]),
              t.Union([
                ChatwootSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Google Analytics'),
                  options: t.Optional(
                    t.Object({
                      trackingId: t.Optional(t.String()),
                      category: t.Optional(t.String()),
                      action: t.Optional(t.String()),
                      label: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                      sendTo: t.Optional(t.String()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('OpenAI'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        task: t.Optional(t.Not(t.Unknown())),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      t.Object({
                        task: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        advancedSettings: t.Optional(
                          t.Object({ temperature: t.Optional(t.Unknown()) }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
                EmailSchema,
                PixelSchema,
                GoogleSheetsSchema,
                MakeComSchema,
                PabblySchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
                  options: t.Optional(
                    t.Object({
                      variablesForTest: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      responseVariableMapping: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            bodyPath: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      isCustomBody: t.Optional(t.Boolean()),
                      isExecutedOnClient: t.Optional(t.Boolean()),
                      webhook: t.Optional(
                        t.Object({
                          queryParams: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          headers: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          method: t.Optional(
                            t.UnionEnum(
                              [
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ],
                              { default: undefined },
                            ),
                          ),
                          url: t.Optional(t.String()),
                          body: t.Optional(t.String()),
                        }),
                      ),
                      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                      proxyCredentialsId: t.Optional(t.String()),
                    }),
                  ),
                }),
                ZapierSchema,
              ]),
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('openai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      AskAssistantSchema,
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Ask Model'),
                        model: t.Optional(t.String()),
                        message: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        responseIdVariableId: t.Optional(t.String()),
                        fileSearchVectorStoreIds: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        fileSearchMaxNumResults: t.Optional(t.Unknown()),
                        fileSearchScoreThreshold: t.Optional(t.Unknown()),
                        webSearchEnabled: t.Optional(t.Boolean()),
                        codeInterpreterEnabled: t.Optional(t.Boolean()),
                        functions: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create speech'),
                        model: t.Optional(t.String()),
                        input: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        voice: t.Optional(
                          t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                            default: undefined,
                          }),
                        ),
                        saveUrlInVariableId: t.Optional(t.String()),
                      }),
                      CreateTranscriptionSchema,
                    ]),
                  ),
                }),
                CalComSchema,
                ChatNodeSchema,
                QrCodeSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('dify-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        query: t.Optional(t.String()),
                        conversationVariableId: t.Optional(t.String()),
                        user: t.Optional(t.String()),
                        inputs: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseMapping: t.Optional(t.Unknown()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('mistral'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('anthropic'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        systemMessage: t.Optional(t.String()),
                        temperature: t.Optional(t.Unknown()),
                        maxTokens: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('together-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('open-router'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('groq'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('perplexity'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('deepseek'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('blink'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      GetUsersSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Send Feed Event'),
                        categoryId: t.Optional(t.String()),
                        ribbonColor: t.Optional(t.String()),
                        sections: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        allowComments: t.Optional(t.Boolean()),
                        allowReactions: t.Optional(t.Boolean()),
                        userIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        groupIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        pushNotification: t.Optional(
                          t.Object({
                            title: t.Optional(t.Unknown()),
                            text: t.Optional(t.Unknown()),
                          }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      SendChatMessageSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Redirect'),
                        url: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                }),
                GmailSchema,
              ]),
            ]),
          ),
        }),
      ),
      edges: t.Array(
        t.Object({
          id: t.String(),
          from: t.Union([
            t.Object({
              blockId: t.String(),
              itemId: t.Optional(t.String()),
              pathId: t.Optional(t.String()),
            }),
            t.Object({ eventId: t.String() }),
          ]),
          to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
        }),
      ),
      variables: t.Array(
        t.Object({
          id: t.String(),
          name: t.String(),
          isSessionVariable: t.Optional(t.Boolean()),
          value: t.Optional(
            t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
          ),
        }),
      ),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
      settings: t.Object({
        general: t.Optional(
          t.Object({
            isBrandingEnabled: t.Optional(t.Boolean()),
            isTypingEmulationEnabled: t.Optional(t.Boolean()),
            isInputPrefillEnabled: t.Optional(t.Boolean()),
            isHideQueryParamsEnabled: t.Optional(t.Boolean()),
            isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
            rememberUser: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
              }),
            ),
            systemMessages: t.Optional(
              t.Object({
                invalidMessage: t.Optional(t.String()),
                botClosed: t.Optional(t.String()),
                networkErrorTitle: t.Optional(t.String()),
                networkErrorMessage: t.Optional(t.String()),
                popupBlockedTitle: t.Optional(t.String()),
                popupBlockedDescription: t.Optional(t.String()),
                popupBlockedButtonLabel: t.Optional(t.String()),
                fileUploadError: t.Optional(t.String()),
                fileUploadSizeError: t.Optional(t.String()),
                whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        typingEmulation: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            speed: t.Optional(t.Number()),
            maxDelay: t.Optional(t.Number()),
            delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
            isDisabledOnFirstMessage: t.Optional(t.Boolean()),
          }),
        ),
        metadata: t.Optional(
          t.Object({
            title: t.Optional(t.String()),
            description: t.Optional(t.String()),
            imageUrl: t.Optional(t.String()),
            favIconUrl: t.Optional(t.String()),
            customHeadCode: t.Optional(t.String()),
            googleTagManagerId: t.Optional(t.String()),
            allowIndexing: t.Optional(t.Boolean()),
          }),
        ),
        whatsApp: t.Optional(t.Unknown()),
        publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
        security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
      }),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      icon: t.Union([t.String(), t.Null()]),
      folderId: t.Union([t.String(), t.Null()]),
      publicId: t.Union([t.String(), t.Null()]),
      customDomain: t.Union([t.String(), t.Null()]),
      workspaceId: t.String({ minLength: 1 }),
      resultsTablePreferences: t.Union([
        t.Object({
          columnsOrder: t.Array(t.String()),
          columnsVisibility: t.Record(t.String(), t.Boolean()),
          columnsWidth: t.Record(t.String(), t.Number()),
        }),
        t.Null(),
      ]),
      isArchived: t.Boolean(),
      isClosed: t.Boolean(),
      whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
      riskLevel: t.Union([t.Number(), t.Null()]),
      spaceId: t.Union([t.String(), t.Null()]),
    }),
  }),
  typebotUpdateTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUpdateTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUpdateTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUpdateTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUpdateTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotPublishTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotPublishTypebotResponse200: t.Object({
    message: t.Literal('success'),
    warnings: t.Optional(
      t.Array(t.Object({ type: t.Literal('trademarkInfringement'), trademark: t.String() })),
    ),
  }),
  typebotPublishTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotPublishTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotPublishTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotPublishTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotPublishTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUnpublishTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotUnpublishTypebotResponse200: t.Object({ message: t.Literal('success') }),
  typebotUnpublishTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUnpublishTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUnpublishTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUnpublishTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotUnpublishTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetPublishedTypebotParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  typebotGetPublishedTypebotQuery: t.Object({
    migrateToLatestVersion: t.Optional(
      t.Boolean({
        description: 'If enabled, the typebot will be converted to the latest schema version',
        default: false,
      }),
    ),
  }),
  typebotGetPublishedTypebotResponse200: t.Object({
    publishedTypebot: t.Union([
      t.Union([
        t.Object({
          id: t.String(),
          version: t.UnionEnum(['6', '6.1'], { default: undefined }),
          createdAt: t.Date(),
          updatedAt: t.Date(),
          lastActivityAt: t.Optional(t.Union([t.Date(), t.Null()])),
          typebotId: t.String(),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('text'),
                      content: t.Optional(
                        t.Object({
                          html: t.Optional(t.String()),
                          richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          plainText: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    ImageSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('video'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.String()),
                          id: t.Optional(t.String()),
                          type: t.Optional(
                            t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                              default: undefined,
                            }),
                          ),
                          height: t.Optional(t.Unknown()),
                          aspectRatio: t.Optional(t.String()),
                          maxWidth: t.Optional(t.String()),
                          queryParamsStr: t.Optional(t.String()),
                          areControlsDisplayed: t.Optional(t.Boolean()),
                          isAutoplayEnabled: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('embed'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.String()),
                          height: t.Optional(t.Unknown()),
                          waitForEvent: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              name: t.Optional(t.Unknown()),
                              saveDataInVariableId: t.Optional(t.Unknown()),
                            }),
                          ),
                        }),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('number input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          labels: t.Optional(
                            t.Object({
                              placeholder: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                            }),
                          ),
                          min: t.Optional(t.Unknown()),
                          max: t.Optional(t.Unknown()),
                          step: t.Optional(t.Unknown()),
                          locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                          style: t.Optional(
                            t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                              default: undefined,
                            }),
                          ),
                          currency: t.Optional(t.String()),
                          unit: t.Optional(
                            t.UnionEnum(
                              [
                                'acre',
                                'bit',
                                'byte',
                                'celsius',
                                'centimeter',
                                'day',
                                'degree',
                                'fahrenheit',
                                'fluid-ounce',
                                'foot',
                                'gallon',
                                'gigabit',
                                'gigabyte',
                                'gram',
                                'hectare',
                                'hour',
                                'inch',
                                'kilobit',
                                'kilobyte',
                                'kilogram',
                                'kilometer',
                                'liter',
                                'megabit',
                                'megabyte',
                                'meter',
                                'microsecond',
                                'mile',
                                'mile-scandinavian',
                                'milliliter',
                                'millimeter',
                                'millisecond',
                                'minute',
                                'month',
                                'nanosecond',
                                'ounce',
                                'percent',
                                'petabyte',
                                'pound',
                                'second',
                                'stone',
                                'terabit',
                                'terabyte',
                                'week',
                                'yard',
                                'year',
                              ],
                              { default: undefined },
                            ),
                          ),
                        }),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('rating input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          buttonType: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                          length: t.Optional(t.Number()),
                          startsAt: t.Optional(t.Unknown()),
                          labels: t.Optional(
                            t.Object({
                              left: t.Optional(t.Unknown()),
                              right: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                            }),
                          ),
                          customIcon: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              svg: t.Optional(t.Unknown()),
                            }),
                          ),
                          isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    ConditionSchema,
                    AbTestSchema,
                    WebhookSchema,
                  ]),
                  t.Union([
                    ChatwootSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Analytics'),
                      options: t.Optional(
                        t.Object({
                          trackingId: t.Optional(t.String()),
                          category: t.Optional(t.String()),
                          action: t.Optional(t.String()),
                          label: t.Optional(t.String()),
                          value: t.Optional(t.Unknown()),
                          sendTo: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('OpenAI'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            task: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            task: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            advancedSettings: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                          }),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ]),
                      ),
                    }),
                    EmailSchema,
                    PixelSchema,
                    GoogleSheetsSchema,
                    MakeComSchema,
                    PabblySchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          responseVariableMapping: t.Optional(
                            t.Array(t.Union([t.Unknown(), t.Null()])),
                          ),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('openai'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          AskAssistantSchema,
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            message: t.Optional(t.Unknown()),
                            instructions: t.Optional(t.Unknown()),
                            responseIdVariableId: t.Optional(t.Unknown()),
                            fileSearchVectorStoreIds: t.Optional(t.Unknown()),
                            fileSearchMaxNumResults: t.Optional(t.Unknown()),
                            fileSearchScoreThreshold: t.Optional(t.Unknown()),
                            webSearchEnabled: t.Optional(t.Unknown()),
                            codeInterpreterEnabled: t.Optional(t.Unknown()),
                            functions: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            prompt: t.Optional(t.Unknown()),
                            variablesToExtract: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            input: t.Optional(t.Unknown()),
                            instructions: t.Optional(t.Unknown()),
                            voice: t.Optional(t.Unknown()),
                            saveUrlInVariableId: t.Optional(t.Unknown()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('dify-ai'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            query: t.Optional(t.Unknown()),
                            conversationVariableId: t.Optional(t.Unknown()),
                            user: t.Optional(t.Unknown()),
                            inputs: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          QueryKnowledgeBaseSchema,
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('mistral'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            prompt: t.Optional(t.Unknown()),
                            variablesToExtract: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    ElevenlabsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('anthropic'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            systemMessage: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            maxTokens: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            prompt: t.Optional(t.Unknown()),
                            variablesToExtract: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('together-ai'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('open-router'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('groq'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('perplexity'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('deepseek'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('blink'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          GetUsersSchema,
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            categoryId: t.Optional(t.Unknown()),
                            ribbonColor: t.Optional(t.Unknown()),
                            sections: t.Optional(t.Unknown()),
                            allowComments: t.Optional(t.Unknown()),
                            allowReactions: t.Optional(t.Unknown()),
                            userIds: t.Optional(t.Unknown()),
                            groupIds: t.Optional(t.Unknown()),
                            pushNotification: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          SendChatMessageSchema,
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            url: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
          events: t.Tuple([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              type: t.Literal('start'),
            }),
          ]),
          edges: t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          theme: t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
          settings: t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(t.Unknown()),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
        }),
        t.Object({
          id: t.String(),
          version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
          createdAt: t.Date(),
          updatedAt: t.Date(),
          lastActivityAt: t.Optional(t.Union([t.Date(), t.Null()])),
          typebotId: t.String(),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('text'),
                      content: t.Optional(
                        t.Object({
                          html: t.Optional(t.String()),
                          richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          plainText: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    ImageSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('video'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.String()),
                          id: t.Optional(t.String()),
                          type: t.Optional(
                            t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                              default: undefined,
                            }),
                          ),
                          height: t.Optional(t.Unknown()),
                          aspectRatio: t.Optional(t.String()),
                          maxWidth: t.Optional(t.String()),
                          queryParamsStr: t.Optional(t.String()),
                          areControlsDisplayed: t.Optional(t.Boolean()),
                          isAutoplayEnabled: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('embed'),
                      content: t.Optional(
                        t.Object({
                          url: t.Optional(t.String()),
                          height: t.Optional(t.Unknown()),
                          waitForEvent: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              name: t.Optional(t.Unknown()),
                              saveDataInVariableId: t.Optional(t.Unknown()),
                            }),
                          ),
                        }),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('number input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          labels: t.Optional(
                            t.Object({
                              placeholder: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                            }),
                          ),
                          min: t.Optional(t.Unknown()),
                          max: t.Optional(t.Unknown()),
                          step: t.Optional(t.Unknown()),
                          locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                          style: t.Optional(
                            t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                              default: undefined,
                            }),
                          ),
                          currency: t.Optional(t.String()),
                          unit: t.Optional(
                            t.UnionEnum(
                              [
                                'acre',
                                'bit',
                                'byte',
                                'celsius',
                                'centimeter',
                                'day',
                                'degree',
                                'fahrenheit',
                                'fluid-ounce',
                                'foot',
                                'gallon',
                                'gigabit',
                                'gigabyte',
                                'gram',
                                'hectare',
                                'hour',
                                'inch',
                                'kilobit',
                                'kilobyte',
                                'kilogram',
                                'kilometer',
                                'liter',
                                'megabit',
                                'megabyte',
                                'meter',
                                'microsecond',
                                'mile',
                                'mile-scandinavian',
                                'milliliter',
                                'millimeter',
                                'millisecond',
                                'minute',
                                'month',
                                'nanosecond',
                                'ounce',
                                'percent',
                                'petabyte',
                                'pound',
                                'second',
                                'stone',
                                'terabit',
                                'terabyte',
                                'week',
                                'yard',
                                'year',
                              ],
                              { default: undefined },
                            ),
                          ),
                        }),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('rating input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          buttonType: t.Optional(t.Union([t.Unknown(), t.Unknown()])),
                          length: t.Optional(t.Number()),
                          startsAt: t.Optional(t.Unknown()),
                          labels: t.Optional(
                            t.Object({
                              left: t.Optional(t.Unknown()),
                              right: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                            }),
                          ),
                          customIcon: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              svg: t.Optional(t.Unknown()),
                            }),
                          ),
                          isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    CardsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          dynamicVariableId: t.Optional(t.String()),
                          isSearchable: t.Optional(t.Boolean()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('file input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isRequired: t.Optional(t.Boolean()),
                          isMultipleAllowed: t.Optional(t.Boolean()),
                          labels: t.Optional(
                            t.Object({
                              placeholder: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                              clear: t.Optional(t.Unknown()),
                              skip: t.Optional(t.Unknown()),
                              success: t.Optional(t.Unknown()),
                            }),
                          ),
                          allowedFileTypes: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              types: t.Optional(t.Unknown()),
                            }),
                          ),
                          capture: t.Optional(
                            t.UnionEnum(['environment', 'user'], { default: undefined }),
                          ),
                          sizeLimit: t.Optional(t.Number()),
                          visibility: t.Optional(
                            t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                          ),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('picture choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          pictureSrc: t.Optional(t.Unknown()),
                          title: t.Optional(t.Unknown()),
                          description: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          isSearchable: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          dynamicItems: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              titlesVariableId: t.Optional(t.Unknown()),
                              descriptionsVariableId: t.Optional(t.Unknown()),
                              pictureSrcsVariableId: t.Optional(t.Unknown()),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Condition'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(t.Not(t.Unknown())),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('AB test'),
                      items: t.Tuple([
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                      ]),
                      options: t.Optional(
                        t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
                      ),
                    }),
                  ]),
                  t.Union([
                    ChatwootSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Analytics'),
                      options: t.Optional(
                        t.Object({
                          trackingId: t.Optional(t.String()),
                          category: t.Optional(t.String()),
                          action: t.Optional(t.String()),
                          label: t.Optional(t.String()),
                          value: t.Optional(t.Unknown()),
                          sendTo: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('OpenAI'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            task: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            task: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            advancedSettings: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                          }),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ]),
                      ),
                    }),
                    EmailSchema,
                    PixelSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Sheets'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                            cellsToExtract: t.Optional(t.Unknown()),
                            totalRowsToExtract: t.Optional(t.Unknown()),
                          }),
                          InsertARowSchema,
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            cellsToUpsert: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Make.com'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          responseVariableMapping: t.Optional(
                            t.Array(t.Union([t.Unknown(), t.Null()])),
                          ),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Pabbly'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          responseVariableMapping: t.Optional(
                            t.Array(t.Union([t.Unknown(), t.Null()])),
                          ),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          responseVariableMapping: t.Optional(
                            t.Array(t.Union([t.Unknown(), t.Null()])),
                          ),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Zapier'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          responseVariableMapping: t.Optional(
                            t.Array(t.Union([t.Unknown(), t.Null()])),
                          ),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                  ]),
                ]),
              ),
            }),
          ),
          events: t.Null(),
          edges: t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          theme: t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
          settings: t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(t.Unknown()),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
        }),
      ]),
      t.Null(),
    ]),
    version: t.Optional(
      t.Union(
        [
          t.UnionEnum(['3', '4', '5'], { default: undefined }),
          t.UnionEnum(['6', '6.1'], { default: undefined }),
        ],
        {
          description:
            'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
        },
      ),
    ),
  }),
  typebotGetPublishedTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetPublishedTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetPublishedTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetPublishedTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotGetPublishedTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotImportTypebotBody: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
    typebot: t.Optional(
      t.Union([
        t.Object({
          version: t.UnionEnum(['6', '6.1'], { default: undefined }),
          name: t.String(),
          events: t.Tuple([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              type: t.Literal('start'),
            }),
          ]),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    NumberInputSchema,
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    RatingInputSchema,
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    ConditionSchema,
                    AbTestSchema,
                    WebhookSchema,
                  ]),
                  t.Union([
                    ChatwootSchema,
                    GoogleAnalyticsSchema,
                    OpenaiSchema,
                    EmailSchema,
                    PixelSchema,
                    GoogleSheetsSchema,
                    MakeComSchema,
                    PabblySchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  t.Union([
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('openai'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            messages: t.Optional(t.Unknown()),
                            tools: t.Optional(t.Unknown()),
                            temperature: t.Optional(t.Unknown()),
                            responseMapping: t.Optional(t.Unknown()),
                          }),
                          AskAssistantSchema,
                          AskModelSchema,
                          GenerateVariablesSchema,
                          t.Object({
                            baseUrl: t.Optional(t.Unknown()),
                            apiVersion: t.Optional(t.Unknown()),
                            credentialsId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            model: t.Optional(t.Unknown()),
                            input: t.Optional(t.Unknown()),
                            instructions: t.Optional(t.Unknown()),
                            voice: t.Optional(t.Unknown()),
                            saveUrlInVariableId: t.Optional(t.Unknown()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    DifyAiSchema,
                    MistralSchema,
                    ElevenlabsSchema,
                    AnthropicSchema,
                    TogetherAiSchema,
                    OpenRouterSchema,
                    NocodbSchema,
                    SegmentSchema,
                    GroqSchema,
                    ZendeskSchema,
                    PosthogSchema,
                    PerplexitySchema,
                    DeepseekSchema,
                    BlinkSchema,
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
          edges: t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          theme: t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
          settings: t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                startCondition: t.Optional(
                  t.Object({
                    logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                    comparisons: t.Array(
                      t.Object({
                        id: t.String(),
                        comparisonOperator: t.Optional(
                          t.UnionEnum(
                            [
                              'Equal to',
                              'Not equal',
                              'Contains',
                              'Does not contain',
                              'Greater than',
                              'Greater or equal to',
                              'Less than',
                              'Less or equal to',
                              'Is set',
                              'Is empty',
                              'Starts with',
                              'Ends with',
                              'Matches regex',
                              'Does not match regex',
                            ],
                            { default: undefined },
                          ),
                        ),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  }),
                ),
                sessionExpiryTimeout: t.Optional(
                  t.Number({
                    minimum: 0.01,
                    maximum: 48,
                    description: 'Expiration delay in hours after latest interaction',
                  }),
                ),
                errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
                isWebhookForwardingEnabled: t.Optional(t.Boolean()),
                webhookForwardingEventTypes: t.Optional(
                  t.Array(
                    t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], {
                      default: undefined,
                    }),
                  ),
                ),
              }),
            ),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
          icon: t.Union([t.String(), t.Null()]),
          folderId: t.Union([t.String(), t.Null()]),
          resultsTablePreferences: t.Optional(
            t.Union([
              t.Object({
                columnsOrder: t.Array(t.String()),
                columnsVisibility: t.Record(t.String(), t.Boolean()),
                columnsWidth: t.Record(t.String(), t.Number()),
              }),
              t.Null(),
            ]),
          ),
          selectedThemeTemplateId: t.Optional(t.Union([t.String(), t.Null()])),
          workspaceId: t.Optional(t.String()),
          id: t.Optional(t.String()),
        }),
        t.Object({
          version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
          name: t.String(),
          events: t.Null(),
          groups: t.Array(
            t.Object({
              id: t.String(),
              title: t.String(),
              graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
              blocks: t.Array(
                t.Union([
                  StartSchema,
                  t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                  t.Union([
                    TextInputSchema,
                    EmailInputSchema,
                    NumberInputSchema,
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    RatingInputSchema,
                    CardsSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          dynamicVariableId: t.Optional(t.String()),
                          isSearchable: t.Optional(t.Boolean()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('file input'),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isRequired: t.Optional(t.Boolean()),
                          isMultipleAllowed: t.Optional(t.Boolean()),
                          labels: t.Optional(
                            t.Object({
                              placeholder: t.Optional(t.Unknown()),
                              button: t.Optional(t.Unknown()),
                              clear: t.Optional(t.Unknown()),
                              skip: t.Optional(t.Unknown()),
                              success: t.Optional(t.Unknown()),
                            }),
                          ),
                          allowedFileTypes: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              types: t.Optional(t.Unknown()),
                            }),
                          ),
                          capture: t.Optional(
                            t.UnionEnum(['environment', 'user'], { default: undefined }),
                          ),
                          sizeLimit: t.Optional(t.Number()),
                          visibility: t.Optional(
                            t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                          ),
                        }),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('picture choice input'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          pictureSrc: t.Optional(t.Unknown()),
                          title: t.Optional(t.Unknown()),
                          description: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          displayCondition: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(
                        t.Object({
                          variableId: t.Optional(t.String()),
                          isMultipleChoice: t.Optional(t.Boolean()),
                          isSearchable: t.Optional(t.Boolean()),
                          buttonLabel: t.Optional(t.String()),
                          searchInputPlaceholder: t.Optional(t.String()),
                          dynamicItems: t.Optional(
                            t.Object({
                              isEnabled: t.Optional(t.Unknown()),
                              titlesVariableId: t.Optional(t.Unknown()),
                              descriptionsVariableId: t.Optional(t.Unknown()),
                              pictureSrcsVariableId: t.Optional(t.Unknown()),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                  t.Union([
                    CodeSchema,
                    RedirectSchema,
                    SetVariableSchema,
                    TypebotLinkSchema,
                    WaitSchema,
                    JumpSchema,
                    ReturnSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Condition'),
                      items: t.Array(
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          content: t.Optional(t.Unknown()),
                        }),
                      ),
                      options: t.Optional(t.Not(t.Unknown())),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('AB test'),
                      items: t.Tuple([
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                        t.Object({
                          id: t.Optional(t.Unknown()),
                          blockId: t.Optional(t.Unknown()),
                          outgoingEdgeId: t.Optional(t.Unknown()),
                          path: t.Optional(t.Unknown()),
                        }),
                      ]),
                      options: t.Optional(
                        t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
                      ),
                    }),
                  ]),
                  t.Union([
                    ChatwootSchema,
                    GoogleAnalyticsSchema,
                    OpenaiSchema,
                    EmailSchema,
                    PixelSchema,
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Google Sheets'),
                      options: t.Optional(
                        t.Union([
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                            cellsToExtract: t.Optional(t.Unknown()),
                            totalRowsToExtract: t.Optional(t.Unknown()),
                          }),
                          InsertARowSchema,
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                            cellsToUpsert: t.Optional(t.Unknown()),
                            referenceCell: t.Optional(t.Unknown()),
                            filter: t.Optional(t.Unknown()),
                          }),
                          t.Object({
                            credentialsId: t.Optional(t.Unknown()),
                            sheetId: t.Optional(t.Unknown()),
                            spreadsheetId: t.Optional(t.Unknown()),
                            action: t.Optional(t.Unknown()),
                          }),
                        ]),
                      ),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Make.com'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Pabbly'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Webhook', {
                        description: 'Legacy name for HTTP Request block',
                      }),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                    t.Object({
                      id: t.String(),
                      outgoingEdgeId: t.Optional(t.String()),
                      type: t.Literal('Zapier'),
                      options: t.Optional(
                        t.Object({
                          variablesForTest: t.Optional(t.Array(t.Unknown())),
                          responseVariableMapping: t.Optional(t.Array(t.Unknown())),
                          isCustomBody: t.Optional(t.Boolean()),
                          isExecutedOnClient: t.Optional(t.Boolean()),
                          webhook: t.Optional(
                            t.Object({
                              id: t.Optional(t.Unknown()),
                              queryParams: t.Optional(t.Unknown()),
                              headers: t.Optional(t.Unknown()),
                              method: t.Optional(t.Unknown()),
                              url: t.Optional(t.Unknown()),
                              body: t.Optional(t.Unknown()),
                            }),
                          ),
                          timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                          proxyCredentialsId: t.Optional(t.String()),
                        }),
                      ),
                      webhookId: t.Optional(t.String()),
                    }),
                  ]),
                ]),
              ),
            }),
          ),
          edges: t.Array(
            t.Object({
              id: t.String(),
              from: t.Union([
                t.Object({
                  blockId: t.String(),
                  itemId: t.Optional(t.String()),
                  pathId: t.Optional(t.String()),
                }),
                t.Object({ eventId: t.String() }),
              ]),
              to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
            }),
          ),
          variables: t.Array(
            t.Object({
              id: t.String(),
              name: t.String(),
              isSessionVariable: t.Optional(t.Boolean()),
              value: t.Optional(
                t.Union([
                  t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
                  t.Null(),
                ]),
              ),
            }),
          ),
          theme: t.Object({
            general: t.Optional(
              t.Object({
                font: t.Optional(
                  t.Union([
                    t.String(),
                    t.Union([
                      GoogleSchema,
                      t.Object({
                        type: t.Literal('Custom'),
                        family: t.Optional(t.String()),
                        css: t.Optional(t.String()),
                        url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                      }),
                    ]),
                  ]),
                ),
                background: t.Optional(
                  t.Object({
                    type: t.Optional(
                      t.UnionEnum(['Color', 'Image', 'None'], { default: undefined }),
                    ),
                    content: t.Optional(t.String()),
                  }),
                ),
                progressBar: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    color: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                    thickness: t.Optional(t.Number()),
                    position: t.Optional(
                      t.UnionEnum(['fixed', 'absolute'], { default: undefined }),
                    ),
                  }),
                ),
              }),
            ),
            chat: t.Optional(
              t.Object({
                container: t.Optional(
                  t.Object({
                    maxWidth: t.Optional(t.String()),
                    maxHeight: t.Optional(t.String()),
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                hostAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                guestAvatar: t.Optional(
                  t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
                ),
                hostBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                guestBubbles: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                buttons: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                  }),
                ),
                inputs: t.Optional(
                  t.Object({
                    backgroundColor: t.Optional(t.String()),
                    color: t.Optional(t.String()),
                    blur: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    shadow: t.Optional(
                      t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                    ),
                    border: t.Optional(
                      t.Object({
                        thickness: t.Optional(t.Number()),
                        color: t.Optional(t.String()),
                        roundeness: t.Optional(
                          t.UnionEnum(['none', 'medium', 'large', 'custom'], {
                            default: undefined,
                          }),
                        ),
                        customRoundeness: t.Optional(t.Number()),
                        opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                      }),
                    ),
                    placeholderColor: t.Optional(t.String()),
                  }),
                ),
                roundness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large'], {
                    description: 'Deprecated, use `container.border.roundeness` instead',
                    default: undefined,
                  }),
                ),
                buttonsInput: t.Optional(
                  t.Object({
                    layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                  }),
                ),
              }),
            ),
            customCss: t.Optional(t.String()),
          }),
          settings: t.Object({
            general: t.Optional(
              t.Object({
                isBrandingEnabled: t.Optional(t.Boolean()),
                isTypingEmulationEnabled: t.Optional(t.Boolean()),
                isInputPrefillEnabled: t.Optional(t.Boolean()),
                isHideQueryParamsEnabled: t.Optional(t.Boolean()),
                isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
                rememberUser: t.Optional(
                  t.Object({
                    isEnabled: t.Optional(t.Boolean()),
                    storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
                  }),
                ),
                systemMessages: t.Optional(
                  t.Object({
                    invalidMessage: t.Optional(t.String()),
                    botClosed: t.Optional(t.String()),
                    networkErrorTitle: t.Optional(t.String()),
                    networkErrorMessage: t.Optional(t.String()),
                    popupBlockedTitle: t.Optional(t.String()),
                    popupBlockedDescription: t.Optional(t.String()),
                    popupBlockedButtonLabel: t.Optional(t.String()),
                    fileUploadError: t.Optional(t.String()),
                    fileUploadSizeError: t.Optional(t.String()),
                    whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
                  }),
                ),
              }),
            ),
            typingEmulation: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                speed: t.Optional(t.Number()),
                maxDelay: t.Optional(t.Number()),
                delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
                isDisabledOnFirstMessage: t.Optional(t.Boolean()),
              }),
            ),
            metadata: t.Optional(
              t.Object({
                title: t.Optional(t.String()),
                description: t.Optional(t.String()),
                imageUrl: t.Optional(t.String()),
                favIconUrl: t.Optional(t.String()),
                customHeadCode: t.Optional(t.String()),
                googleTagManagerId: t.Optional(t.String()),
                allowIndexing: t.Optional(t.Boolean()),
              }),
            ),
            whatsApp: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                startCondition: t.Optional(
                  t.Object({
                    logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                    comparisons: t.Array(
                      t.Object({
                        id: t.String(),
                        comparisonOperator: t.Optional(
                          t.UnionEnum(
                            [
                              'Equal to',
                              'Not equal',
                              'Contains',
                              'Does not contain',
                              'Greater than',
                              'Greater or equal to',
                              'Less than',
                              'Less or equal to',
                              'Is set',
                              'Is empty',
                              'Starts with',
                              'Ends with',
                              'Matches regex',
                              'Does not match regex',
                            ],
                            { default: undefined },
                          ),
                        ),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  }),
                ),
                sessionExpiryTimeout: t.Optional(
                  t.Number({
                    minimum: 0.01,
                    maximum: 48,
                    description: 'Expiration delay in hours after latest interaction',
                  }),
                ),
                errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
                isWebhookForwardingEnabled: t.Optional(t.Boolean()),
                webhookForwardingEventTypes: t.Optional(
                  t.Array(
                    t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], {
                      default: undefined,
                    }),
                  ),
                ),
              }),
            ),
            publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
            security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
          }),
          icon: t.Union([t.String(), t.Null()]),
          folderId: t.Union([t.String(), t.Null()]),
          resultsTablePreferences: t.Optional(
            t.Union([
              t.Object({
                columnsOrder: t.Array(t.String()),
                columnsVisibility: t.Record(t.String(), t.Boolean()),
                columnsWidth: t.Record(t.String(), t.Number()),
              }),
              t.Null(),
            ]),
          ),
          selectedThemeTemplateId: t.Optional(t.Union([t.String(), t.Null()])),
          workspaceId: t.Optional(t.String()),
          id: t.Optional(t.String()),
        }),
      ]),
    ),
    templateSlug: t.Optional(t.String()),
    folderId: t.Optional(t.Union([t.String(), t.Null()])),
    fromTemplate: t.Optional(t.String()),
  }),
  typebotImportTypebotResponse200: t.Object({
    typebot: t.Object({
      version: t.UnionEnum(['6', '6.1'], { default: undefined }),
      id: t.String(),
      name: t.String(),
      events: t.Tuple([
        t.Object({
          id: t.String(),
          outgoingEdgeId: t.Optional(t.String()),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          type: t.Literal('start'),
        }),
      ]),
      groups: t.Array(
        t.Object({
          id: t.String(),
          title: t.String(),
          graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
          blocks: t.Array(
            t.Union([
              StartSchema,
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('text'),
                  content: t.Optional(
                    t.Object({
                      html: t.Optional(t.String()),
                      richText: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      plainText: t.Optional(t.String()),
                    }),
                  ),
                }),
                ImageSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('video'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      id: t.Optional(t.String()),
                      type: t.Optional(
                        t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                          default: undefined,
                        }),
                      ),
                      height: t.Optional(t.Unknown()),
                      aspectRatio: t.Optional(t.String()),
                      maxWidth: t.Optional(t.String()),
                      queryParamsStr: t.Optional(t.String()),
                      areControlsDisplayed: t.Optional(t.Boolean()),
                      isAutoplayEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('embed'),
                  content: t.Optional(
                    t.Object({
                      url: t.Optional(t.String()),
                      height: t.Optional(t.Unknown()),
                      waitForEvent: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          name: t.Optional(t.String()),
                          saveDataInVariableId: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                }),
                AudioSchema,
              ]),
              t.Union([
                TextInputSchema,
                EmailInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('number input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      labels: t.Optional(
                        t.Object({
                          placeholder: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      min: t.Optional(t.Unknown()),
                      max: t.Optional(t.Unknown()),
                      step: t.Optional(t.Unknown()),
                      locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                      style: t.Optional(
                        t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], {
                          default: undefined,
                        }),
                      ),
                      currency: t.Optional(t.String()),
                      unit: t.Optional(
                        t.UnionEnum(
                          [
                            'acre',
                            'bit',
                            'byte',
                            'celsius',
                            'centimeter',
                            'day',
                            'degree',
                            'fahrenheit',
                            'fluid-ounce',
                            'foot',
                            'gallon',
                            'gigabit',
                            'gigabyte',
                            'gram',
                            'hectare',
                            'hour',
                            'inch',
                            'kilobit',
                            'kilobyte',
                            'kilogram',
                            'kilometer',
                            'liter',
                            'megabit',
                            'megabyte',
                            'meter',
                            'microsecond',
                            'mile',
                            'mile-scandinavian',
                            'milliliter',
                            'millimeter',
                            'millisecond',
                            'minute',
                            'month',
                            'nanosecond',
                            'ounce',
                            'percent',
                            'petabyte',
                            'pound',
                            'second',
                            'stone',
                            'terabit',
                            'terabyte',
                            'week',
                            'yard',
                            'year',
                          ],
                          { default: undefined },
                        ),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('rating input'),
                  options: t.Optional(
                    t.Object({
                      variableId: t.Optional(t.String()),
                      buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                      length: t.Optional(t.Number()),
                      startsAt: t.Optional(t.Unknown()),
                      labels: t.Optional(
                        t.Object({
                          left: t.Optional(t.String()),
                          right: t.Optional(t.String()),
                          button: t.Optional(t.String()),
                        }),
                      ),
                      customIcon: t.Optional(
                        t.Object({
                          isEnabled: t.Optional(t.Boolean()),
                          svg: t.Optional(t.String()),
                        }),
                      ),
                      isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
                CardsSchema,
                ChoiceInputSchema,
                FileInputSchema,
                PictureChoiceInputSchema,
              ]),
              t.Union([
                CodeSchema,
                RedirectSchema,
                SetVariableSchema,
                TypebotLinkSchema,
                WaitSchema,
                JumpSchema,
                ReturnSchema,
                ConditionSchema,
                AbTestSchema,
                WebhookSchema,
              ]),
              t.Union([
                ChatwootSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Google Analytics'),
                  options: t.Optional(
                    t.Object({
                      trackingId: t.Optional(t.String()),
                      category: t.Optional(t.String()),
                      action: t.Optional(t.String()),
                      label: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                      sendTo: t.Optional(t.String()),
                    }),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('OpenAI'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        task: t.Optional(t.Not(t.Unknown())),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      t.Object({
                        task: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        advancedSettings: t.Optional(
                          t.Object({ temperature: t.Optional(t.Unknown()) }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        credentialsId: t.Optional(t.String()),
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
                EmailSchema,
                PixelSchema,
                GoogleSheetsSchema,
                MakeComSchema,
                PabblySchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
                  options: t.Optional(
                    t.Object({
                      variablesForTest: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      responseVariableMapping: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            variableId: t.Optional(t.Unknown()),
                            bodyPath: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      isCustomBody: t.Optional(t.Boolean()),
                      isExecutedOnClient: t.Optional(t.Boolean()),
                      webhook: t.Optional(
                        t.Object({
                          queryParams: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          headers: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                          method: t.Optional(
                            t.UnionEnum(
                              [
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ],
                              { default: undefined },
                            ),
                          ),
                          url: t.Optional(t.String()),
                          body: t.Optional(t.String()),
                        }),
                      ),
                      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                      proxyCredentialsId: t.Optional(t.String()),
                    }),
                  ),
                }),
                ZapierSchema,
              ]),
              t.Union([
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('openai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      AskAssistantSchema,
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Ask Model'),
                        model: t.Optional(t.String()),
                        message: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        responseIdVariableId: t.Optional(t.String()),
                        fileSearchVectorStoreIds: t.Optional(
                          t.Array(t.Union([t.Unknown(), t.Null()])),
                        ),
                        fileSearchMaxNumResults: t.Optional(t.Unknown()),
                        fileSearchScoreThreshold: t.Optional(t.Unknown()),
                        webSearchEnabled: t.Optional(t.Boolean()),
                        codeInterpreterEnabled: t.Optional(t.Boolean()),
                        functions: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        baseUrl: t.Optional(t.String()),
                        apiVersion: t.Optional(t.String()),
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create speech'),
                        model: t.Optional(t.String()),
                        input: t.Optional(t.String()),
                        instructions: t.Optional(t.String()),
                        voice: t.Optional(
                          t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                            default: undefined,
                          }),
                        ),
                        saveUrlInVariableId: t.Optional(t.String()),
                      }),
                      CreateTranscriptionSchema,
                    ]),
                  ),
                }),
                CalComSchema,
                ChatNodeSchema,
                QrCodeSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('dify-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        query: t.Optional(t.String()),
                        conversationVariableId: t.Optional(t.String()),
                        user: t.Optional(t.String()),
                        inputs: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        responseMapping: t.Optional(t.Unknown()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('mistral'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('anthropic'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create Chat Message'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        systemMessage: t.Optional(t.String()),
                        temperature: t.Optional(t.Unknown()),
                        maxTokens: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Generate variables'),
                        model: t.Optional(t.String()),
                        prompt: t.Optional(t.String()),
                        variablesToExtract: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('together-ai'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('open-router'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('groq'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('perplexity'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('deepseek'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Create chat completion'),
                        model: t.Optional(t.String()),
                        messages: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        temperature: t.Optional(t.Unknown()),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                    ]),
                  ),
                }),
                t.Object({
                  id: t.String(),
                  outgoingEdgeId: t.Optional(t.String()),
                  type: t.Literal('blink'),
                  options: t.Optional(
                    t.Union([
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Optional(t.Not(t.Unknown())),
                      }),
                      GetUsersSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Send Feed Event'),
                        categoryId: t.Optional(t.String()),
                        ribbonColor: t.Optional(t.String()),
                        sections: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        allowComments: t.Optional(t.Boolean()),
                        allowReactions: t.Optional(t.Boolean()),
                        userIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        groupIds: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                        pushNotification: t.Optional(
                          t.Object({
                            title: t.Optional(t.Unknown()),
                            text: t.Optional(t.Unknown()),
                          }),
                        ),
                        responseMapping: t.Optional(t.Array(t.Union([t.Unknown(), t.Null()]))),
                      }),
                      SendChatMessageSchema,
                      t.Object({
                        credentialsId: t.Optional(t.String()),
                        action: t.Literal('Redirect'),
                        url: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                }),
                GmailSchema,
              ]),
            ]),
          ),
        }),
      ),
      edges: t.Array(
        t.Object({
          id: t.String(),
          from: t.Union([
            t.Object({
              blockId: t.String(),
              itemId: t.Optional(t.String()),
              pathId: t.Optional(t.String()),
            }),
            t.Object({ eventId: t.String() }),
          ]),
          to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
        }),
      ),
      variables: t.Array(
        t.Object({
          id: t.String(),
          name: t.String(),
          isSessionVariable: t.Optional(t.Boolean()),
          value: t.Optional(
            t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
          ),
        }),
      ),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
      settings: t.Object({
        general: t.Optional(
          t.Object({
            isBrandingEnabled: t.Optional(t.Boolean()),
            isTypingEmulationEnabled: t.Optional(t.Boolean()),
            isInputPrefillEnabled: t.Optional(t.Boolean()),
            isHideQueryParamsEnabled: t.Optional(t.Boolean()),
            isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
            rememberUser: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
              }),
            ),
            systemMessages: t.Optional(
              t.Object({
                invalidMessage: t.Optional(t.String()),
                botClosed: t.Optional(t.String()),
                networkErrorTitle: t.Optional(t.String()),
                networkErrorMessage: t.Optional(t.String()),
                popupBlockedTitle: t.Optional(t.String()),
                popupBlockedDescription: t.Optional(t.String()),
                popupBlockedButtonLabel: t.Optional(t.String()),
                fileUploadError: t.Optional(t.String()),
                fileUploadSizeError: t.Optional(t.String()),
                whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        typingEmulation: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            speed: t.Optional(t.Number()),
            maxDelay: t.Optional(t.Number()),
            delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
            isDisabledOnFirstMessage: t.Optional(t.Boolean()),
          }),
        ),
        metadata: t.Optional(
          t.Object({
            title: t.Optional(t.String()),
            description: t.Optional(t.String()),
            imageUrl: t.Optional(t.String()),
            favIconUrl: t.Optional(t.String()),
            customHeadCode: t.Optional(t.String()),
            googleTagManagerId: t.Optional(t.String()),
            allowIndexing: t.Optional(t.Boolean()),
          }),
        ),
        whatsApp: t.Optional(t.Unknown()),
        publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
        security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
      }),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      icon: t.Union([t.String(), t.Null()]),
      folderId: t.Union([t.String(), t.Null()]),
      publicId: t.Union([t.String(), t.Null()]),
      customDomain: t.Union([t.String(), t.Null()]),
      workspaceId: t.String({ minLength: 1 }),
      resultsTablePreferences: t.Union([
        t.Object({
          columnsOrder: t.Array(t.String()),
          columnsVisibility: t.Record(t.String(), t.Boolean()),
          columnsWidth: t.Record(t.String(), t.Number()),
        }),
        t.Null(),
      ]),
      isArchived: t.Boolean(),
      isClosed: t.Boolean(),
      whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
      riskLevel: t.Union([t.Number(), t.Null()]),
      spaceId: t.Union([t.String(), t.Null()]),
    }),
  }),
  typebotImportTypebotResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotImportTypebotResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotImportTypebotResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotImportTypebotResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  typebotImportTypebotResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestListHttpRequestBlocksParams: t.Object({ typebotId: t.String() }),
  httpRequestListHttpRequestBlocksResponse200: t.Object({
    webhookBlocks: t.Array(
      t.Object({
        id: t.String(),
        type: t.UnionEnum(['Webhook', 'Zapier', 'Make.com', 'Pabbly'], { default: undefined }),
        label: t.String(),
        url: t.Optional(t.String()),
      }),
    ),
  }),
  httpRequestListHttpRequestBlocksResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestListHttpRequestBlocksResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestListHttpRequestBlocksResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestListHttpRequestBlocksResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestListHttpRequestBlocksResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestGetResultExampleParams: t.Object({ typebotId: t.String(), blockId: t.String() }),
  httpRequestGetResultExampleResponse200: t.Object({
    resultExample: t.Record(t.String(), t.Unknown(), { description: 'Can contain any fields.' }),
  }),
  httpRequestGetResultExampleResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestGetResultExampleResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestGetResultExampleResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestGetResultExampleResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestGetResultExampleResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestSubscribeHttpRequestParams: t.Object({ typebotId: t.String(), blockId: t.String() }),
  httpRequestSubscribeHttpRequestBody: t.Object({ url: t.String() }),
  httpRequestSubscribeHttpRequestResponse200: t.Object({
    id: t.String(),
    url: t.Union([t.String(), t.Null()]),
  }),
  httpRequestSubscribeHttpRequestResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestSubscribeHttpRequestResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestSubscribeHttpRequestResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestSubscribeHttpRequestResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestSubscribeHttpRequestResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestUnsubscribeHttpRequestParams: t.Object({ typebotId: t.String(), blockId: t.String() }),
  httpRequestUnsubscribeHttpRequestResponse200: t.Object({
    id: t.String(),
    url: t.Union([t.String(), t.Null()]),
  }),
  httpRequestUnsubscribeHttpRequestResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestUnsubscribeHttpRequestResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestUnsubscribeHttpRequestResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestUnsubscribeHttpRequestResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  httpRequestUnsubscribeHttpRequestResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultsParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  resultsGetResultsQuery: t.Object({
    limit: t.Optional(t.Number({ minimum: 1, maximum: 500, default: 50 })),
    cursor: t.Optional(t.Number()),
    timeFilter: t.Optional(
      t.UnionEnum(
        ['today', 'last7Days', 'last30Days', 'monthToDate', 'lastMonth', 'yearToDate', 'allTime'],
        { default: 'last7Days' },
      ),
    ),
    timeZone: t.Optional(t.String()),
  }),
  resultsGetResultsResponse200: t.Object({
    results: t.Array(
      t.Object({
        id: t.String(),
        createdAt: t.Date(),
        typebotId: t.String(),
        variables: t.Array(
          t.Object({
            id: t.String(),
            name: t.String(),
            isSessionVariable: t.Optional(t.Boolean()),
            value: t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
          }),
        ),
        isCompleted: t.Boolean(),
        hasStarted: t.Union([t.Boolean(), t.Null()]),
        isArchived: t.Union([t.Boolean(), t.Null()]),
        lastChatSessionId: t.Union([t.String(), t.Null()]),
        answers: t.Array(
          t.Object({
            blockId: t.String(),
            content: t.String(),
            attachedFileUrls: t.Optional(t.Array(t.String())),
          }),
        ),
      }),
    ),
    nextCursor: t.Optional(t.Union([t.Number(), t.Null()])),
  }),
  resultsGetResultsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsDeleteResultsParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  resultsDeleteResultsBody: t.Object({
    resultIds: t.Optional(
      t.String({
        description:
          'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
      }),
    ),
  }),
  resultsDeleteResultsResponse200: t.Union([t.Not(t.Unknown()), t.Not(t.Unknown())]),
  resultsDeleteResultsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsDeleteResultsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsDeleteResultsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsDeleteResultsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsDeleteResultsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
    resultId: t.String({
      description:
        'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
    }),
  }),
  resultsGetResultResponse200: t.Object({
    result: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      typebotId: t.String(),
      variables: t.Array(
        t.Object({
          id: t.String(),
          name: t.String(),
          isSessionVariable: t.Optional(t.Boolean()),
          value: t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]),
        }),
      ),
      isCompleted: t.Boolean(),
      hasStarted: t.Union([t.Boolean(), t.Null()]),
      isArchived: t.Union([t.Boolean(), t.Null()]),
      lastChatSessionId: t.Union([t.String(), t.Null()]),
      answers: t.Array(
        t.Object({
          blockId: t.String(),
          content: t.String(),
          attachedFileUrls: t.Optional(t.Array(t.String())),
        }),
      ),
    }),
  }),
  resultsGetResultResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultTranscriptParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
    resultId: t.String({
      description:
        'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
    }),
  }),
  resultsGetResultTranscriptResponse200: t.Object({
    transcript: t.Array(
      t.Object({
        role: t.UnionEnum(['bot', 'user'], { default: undefined }),
        type: t.UnionEnum(['text', 'image', 'video', 'audio'], { default: undefined }),
        text: t.Optional(t.String()),
        image: t.Optional(t.String()),
        video: t.Optional(t.String()),
        audio: t.Optional(t.String()),
      }),
    ),
  }),
  resultsGetResultTranscriptResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultTranscriptResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultTranscriptResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultTranscriptResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultTranscriptResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultLogsParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
    resultId: t.String(),
  }),
  resultsGetResultLogsResponse200: t.Object({
    logs: t.Array(
      t.Object({
        id: t.String(),
        createdAt: t.Date(),
        resultId: t.String(),
        status: t.String(),
        description: t.String(),
        details: t.Union([t.String(), t.Null()]),
        context: t.Union([t.String(), t.Null()]),
      }),
    ),
  }),
  resultsGetResultLogsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultLogsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultLogsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultLogsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  resultsGetResultLogsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeListThemeTemplatesQuery: t.Object({ workspaceId: t.String() }),
  themeListThemeTemplatesResponse200: t.Object({
    themeTemplates: t.Array(
      t.Object({
        id: t.String(),
        name: t.String(),
        theme: t.Object({
          general: t.Optional(
            t.Object({
              font: t.Optional(
                t.Union([
                  t.String(),
                  t.Union([
                    GoogleSchema,
                    t.Object({
                      type: t.Literal('Custom'),
                      family: t.Optional(t.String()),
                      css: t.Optional(t.String()),
                      url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                    }),
                  ]),
                ]),
              ),
              background: t.Optional(
                t.Object({
                  type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                  content: t.Optional(t.String()),
                }),
              ),
              progressBar: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  color: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                  thickness: t.Optional(t.Number()),
                  position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
                }),
              ),
            }),
          ),
          chat: t.Optional(
            t.Object({
              container: t.Optional(
                t.Object({
                  maxWidth: t.Optional(t.String()),
                  maxHeight: t.Optional(t.String()),
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              hostAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              guestAvatar: t.Optional(
                t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
              ),
              hostBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              guestBubbles: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              buttons: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              inputs: t.Optional(
                t.Object({
                  backgroundColor: t.Optional(t.String()),
                  color: t.Optional(t.String()),
                  blur: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  shadow: t.Optional(
                    t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                  ),
                  border: t.Optional(
                    t.Object({
                      thickness: t.Optional(t.Number()),
                      color: t.Optional(t.String()),
                      roundeness: t.Optional(
                        t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                      ),
                      customRoundeness: t.Optional(t.Number()),
                      opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                  placeholderColor: t.Optional(t.String()),
                }),
              ),
              roundness: t.Optional(
                t.UnionEnum(['none', 'medium', 'large'], {
                  description: 'Deprecated, use `container.border.roundeness` instead',
                  default: undefined,
                }),
              ),
              buttonsInput: t.Optional(
                t.Object({
                  layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
                }),
              ),
            }),
          ),
          customCss: t.Optional(t.String()),
        }),
      }),
    ),
  }),
  themeListThemeTemplatesResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeListThemeTemplatesResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeListThemeTemplatesResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeListThemeTemplatesResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeListThemeTemplatesResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeSaveThemeTemplateParams: t.Object({ themeTemplateId: t.String() }),
  themeSaveThemeTemplateBody: t.Object({
    workspaceId: t.String(),
    name: t.String(),
    theme: t.Object({
      general: t.Optional(
        t.Object({
          font: t.Optional(
            t.Union([
              t.String(),
              t.Union([
                GoogleSchema,
                t.Object({
                  type: t.Literal('Custom'),
                  family: t.Optional(t.String()),
                  css: t.Optional(t.String()),
                  url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: t.Optional(
            t.Object({
              type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
              content: t.Optional(t.String()),
            }),
          ),
          progressBar: t.Optional(
            t.Object({
              isEnabled: t.Optional(t.Boolean()),
              color: t.Optional(t.String()),
              backgroundColor: t.Optional(t.String()),
              placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
              thickness: t.Optional(t.Number()),
              position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
            }),
          ),
        }),
      ),
      chat: t.Optional(
        t.Object({
          container: t.Optional(
            t.Object({
              maxWidth: t.Optional(t.String()),
              maxHeight: t.Optional(t.String()),
              backgroundColor: t.Optional(t.String()),
              color: t.Optional(t.String()),
              blur: t.Optional(t.Number()),
              opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              shadow: t.Optional(
                t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
              ),
              border: t.Optional(
                t.Object({
                  thickness: t.Optional(t.Number()),
                  color: t.Optional(t.String()),
                  roundeness: t.Optional(
                    t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                  ),
                  customRoundeness: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: t.Optional(
            t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
          ),
          guestAvatar: t.Optional(
            t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
          ),
          hostBubbles: t.Optional(
            t.Object({
              backgroundColor: t.Optional(t.String()),
              color: t.Optional(t.String()),
              blur: t.Optional(t.Number()),
              opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              shadow: t.Optional(
                t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
              ),
              border: t.Optional(
                t.Object({
                  thickness: t.Optional(t.Number()),
                  color: t.Optional(t.String()),
                  roundeness: t.Optional(
                    t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                  ),
                  customRoundeness: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: t.Optional(
            t.Object({
              backgroundColor: t.Optional(t.String()),
              color: t.Optional(t.String()),
              blur: t.Optional(t.Number()),
              opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              shadow: t.Optional(
                t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
              ),
              border: t.Optional(
                t.Object({
                  thickness: t.Optional(t.Number()),
                  color: t.Optional(t.String()),
                  roundeness: t.Optional(
                    t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                  ),
                  customRoundeness: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: t.Optional(
            t.Object({
              backgroundColor: t.Optional(t.String()),
              color: t.Optional(t.String()),
              blur: t.Optional(t.Number()),
              opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              shadow: t.Optional(
                t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
              ),
              border: t.Optional(
                t.Object({
                  thickness: t.Optional(t.Number()),
                  color: t.Optional(t.String()),
                  roundeness: t.Optional(
                    t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                  ),
                  customRoundeness: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: t.Optional(
            t.Object({
              backgroundColor: t.Optional(t.String()),
              color: t.Optional(t.String()),
              blur: t.Optional(t.Number()),
              opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              shadow: t.Optional(
                t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
              ),
              border: t.Optional(
                t.Object({
                  thickness: t.Optional(t.Number()),
                  color: t.Optional(t.String()),
                  roundeness: t.Optional(
                    t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                  ),
                  customRoundeness: t.Optional(t.Number()),
                  opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: t.Optional(t.String()),
            }),
          ),
          roundness: t.Optional(
            t.UnionEnum(['none', 'medium', 'large'], {
              description: 'Deprecated, use `container.border.roundeness` instead',
              default: undefined,
            }),
          ),
          buttonsInput: t.Optional(
            t.Object({
              layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
            }),
          ),
        }),
      ),
      customCss: t.Optional(t.String()),
    }),
  }),
  themeSaveThemeTemplateResponse200: t.Object({
    themeTemplate: t.Object({
      id: t.String(),
      name: t.String(),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      workspaceId: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
    }),
  }),
  themeSaveThemeTemplateResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeSaveThemeTemplateResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeSaveThemeTemplateResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeSaveThemeTemplateResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeSaveThemeTemplateResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeDeleteThemeTemplateParams: t.Object({ themeTemplateId: t.String() }),
  themeDeleteThemeTemplateBody: t.Object({ workspaceId: t.String() }),
  themeDeleteThemeTemplateResponse200: t.Object({
    themeTemplate: t.Object({
      id: t.String(),
      name: t.String(),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      workspaceId: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
    }),
  }),
  themeDeleteThemeTemplateResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeDeleteThemeTemplateResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeDeleteThemeTemplateResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeDeleteThemeTemplateResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  themeDeleteThemeTemplateResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  collaboratorsGetCollaboratorsParams: t.Object({ typebotId: t.String() }),
  collaboratorsGetCollaboratorsResponse200: t.Object({
    collaborators: t.Array(
      t.Object({
        type: t.UnionEnum(['READ', 'WRITE', 'FULL_ACCESS'], { default: undefined }),
        userId: t.String(),
        typebotId: t.String(),
        createdAt: t.Date(),
        updatedAt: t.Date(),
        user: t.Object({
          name: t.Union([t.String(), t.Null()]),
          image: t.Union([t.String(), t.Null()]),
          email: t.Union([t.String(), t.Null()]),
        }),
      }),
    ),
  }),
  collaboratorsGetCollaboratorsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  collaboratorsGetCollaboratorsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  collaboratorsGetCollaboratorsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  collaboratorsGetCollaboratorsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  collaboratorsGetCollaboratorsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsListCustomDomainsQuery: t.Object({ workspaceId: t.String() }),
  customDomainsListCustomDomainsResponse200: t.Object({
    customDomains: t.Array(t.Object({ name: t.Optional(t.Unknown()), createdAt: t.Date() })),
  }),
  customDomainsListCustomDomainsResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsListCustomDomainsResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsListCustomDomainsResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsListCustomDomainsResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsListCustomDomainsResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsCreateCustomDomainBody: t.Object({ workspaceId: t.String(), name: t.String() }),
  customDomainsCreateCustomDomainResponse200: t.Object({
    customDomain: t.Object({ name: t.Optional(t.Unknown()), createdAt: t.Date() }),
  }),
  customDomainsCreateCustomDomainResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsCreateCustomDomainResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsCreateCustomDomainResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsCreateCustomDomainResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsCreateCustomDomainResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsDeleteCustomDomainParams: t.Object({ name: t.String() }),
  customDomainsDeleteCustomDomainBody: t.Object({ workspaceId: t.String() }),
  customDomainsDeleteCustomDomainResponse200: t.Object({ message: t.Literal('success') }),
  customDomainsDeleteCustomDomainResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsDeleteCustomDomainResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsDeleteCustomDomainResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsDeleteCustomDomainResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsDeleteCustomDomainResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsVerifyCustomDomainParams: t.Object({ name: t.String() }),
  customDomainsVerifyCustomDomainQuery: t.Object({ workspaceId: t.String() }),
  customDomainsVerifyCustomDomainResponse200: t.Object({
    status: t.UnionEnum(
      [
        'Valid Configuration',
        'Invalid Configuration',
        'Domain Not Found',
        'Pending Verification',
        'Unknown Error',
      ],
      { default: undefined },
    ),
    domainJson: t.Object({
      name: t.String(),
      apexName: t.String(),
      projectId: t.String(),
      redirect: t.Union([t.String(), t.Null()]),
      redirectStatusCode: t.Union([t.Number(), t.Null()]),
      gitBranch: t.Union([t.String(), t.Null()]),
      updatedAt: t.Union([t.Number(), t.Null()]),
      createdAt: t.Union([t.Number(), t.Null()]),
      verified: t.Boolean(),
      verification: t.Optional(
        t.Array(
          t.Object({ type: t.String(), domain: t.String(), value: t.String(), reason: t.String() }),
        ),
      ),
    }),
  }),
  customDomainsVerifyCustomDomainResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsVerifyCustomDomainResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsVerifyCustomDomainResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsVerifyCustomDomainResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  customDomainsVerifyCustomDomainResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppSubscribePreviewWebhookQuery: t.Object({
    'hub.challenge': t.String(),
    'hub.verify_token': t.String(),
  }),
  whatsAppSubscribePreviewWebhookResponse200: t.Number(),
  whatsAppSubscribePreviewWebhookResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppSubscribePreviewWebhookResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppSubscribePreviewWebhookResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppSubscribePreviewWebhookResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppSubscribePreviewWebhookResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppPreviewWebhookProcedureHeaders: t.Object({
    'x-hub-signature-256': t.Optional(t.String()),
  }),
  whatsAppPreviewWebhookProcedureBody: t.String(),
  whatsAppPreviewWebhookProcedureResponse200: t.Literal('Message received'),
  whatsAppPreviewWebhookProcedureResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppPreviewWebhookProcedureResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppPreviewWebhookProcedureResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppPreviewWebhookProcedureResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppPreviewWebhookProcedureResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppStartWhatsAppPreviewParams: t.Object({ typebotId: t.String() }),
  whatsAppStartWhatsAppPreviewBody: t.Object({
    to: t.String({ minLength: 1 }),
    startFrom: t.Optional(
      t.Union([
        t.Object({ type: t.Literal('group'), groupId: t.String() }),
        t.Object({ type: t.Literal('event'), eventId: t.String() }),
      ]),
    ),
  }),
  whatsAppStartWhatsAppPreviewResponse200: t.Object({ message: t.String() }),
  whatsAppStartWhatsAppPreviewResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppStartWhatsAppPreviewResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppStartWhatsAppPreviewResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppStartWhatsAppPreviewResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  whatsAppStartWhatsAppPreviewResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersGetFolderParams: t.Object({ folderId: t.String() }),
  foldersGetFolderQuery: t.Object({ workspaceId: t.String() }),
  foldersGetFolderResponse200: t.Object({
    folder: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      name: t.String(),
      parentFolderId: t.Union([t.String(), t.Null()]),
      workspaceId: t.String(),
    }),
  }),
  foldersGetFolderResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersGetFolderResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersGetFolderResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersGetFolderResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersGetFolderResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersDeleteFolderParams: t.Object({ folderId: t.String() }),
  foldersDeleteFolderBody: t.Object({ workspaceId: t.String() }),
  foldersDeleteFolderResponse200: t.Object({
    folder: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      name: t.String(),
      parentFolderId: t.Union([t.String(), t.Null()]),
      workspaceId: t.String(),
    }),
  }),
  foldersDeleteFolderResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersDeleteFolderResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersDeleteFolderResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersDeleteFolderResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersDeleteFolderResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersUpdateFolderParams: t.Object({ folderId: t.String() }),
  foldersUpdateFolderBody: t.Object({
    workspaceId: t.String(),
    folder: t.Object({
      name: t.Optional(t.String()),
      parentFolderId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
  foldersUpdateFolderResponse200: t.Object({
    folder: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      name: t.String(),
      parentFolderId: t.Union([t.String(), t.Null()]),
      workspaceId: t.String(),
    }),
  }),
  foldersUpdateFolderResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersUpdateFolderResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersUpdateFolderResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersUpdateFolderResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersUpdateFolderResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersListFoldersQuery: t.Object({
    workspaceId: t.String(),
    parentFolderId: t.Optional(t.String()),
  }),
  foldersListFoldersResponse200: t.Object({
    folders: t.Array(t.Object({ id: t.String(), name: t.String(), createdAt: t.Date() })),
  }),
  foldersListFoldersResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersListFoldersResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersListFoldersResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersListFoldersResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersListFoldersResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersCreateFolderBody: t.Object({
    id: t.Optional(t.String({ pattern: '^[0-9a-z]+$' })),
    folderName: t.Optional(t.String()),
    workspaceId: t.String(),
    parentFolderId: t.Optional(t.String()),
  }),
  foldersCreateFolderResponse200: t.Object({
    folder: t.Object({
      id: t.String(),
      createdAt: t.Date(),
      updatedAt: t.Date(),
      name: t.String(),
      parentFolderId: t.Union([t.String(), t.Null()]),
      workspaceId: t.String(),
    }),
  }),
  foldersCreateFolderResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersCreateFolderResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersCreateFolderResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersCreateFolderResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  foldersCreateFolderResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userUpdateBody: t.Object({
    updates: t.Object({
      onboardingCategories: t.Optional(t.Array(t.String())),
      displayedInAppNotifications: t.Optional(
        t.Union([t.Record(t.String(), t.Boolean()), t.Null()]),
      ),
      groupTitlesAutoGeneration: t.Optional(
        t.Union([
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            provider: t.Optional(t.String()),
            credentialsId: t.Optional(t.String()),
            model: t.Optional(t.String()),
            prompt: t.Optional(t.String()),
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      image: t.Optional(t.Union([t.String(), t.Null()])),
      company: t.Optional(t.Union([t.String(), t.Null()])),
      graphNavigation: t.Optional(
        t.Union([t.UnionEnum(['MOUSE', 'TRACKPAD'], { default: undefined }), t.Null()]),
      ),
      preferredAppAppearance: t.Optional(t.Union([t.String(), t.Null()])),
      preferredLanguage: t.Optional(t.Union([t.String(), t.Null()])),
      referral: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
  userUpdateResponse200: t.Object({
    id: t.String(),
    name: t.Union([t.String(), t.Null()]),
    email: t.String(),
    image: t.Union([t.String(), t.Null()]),
    company: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    lastActivityAt: t.Date(),
    graphNavigation: t.Union([
      t.UnionEnum(['MOUSE', 'TRACKPAD'], { default: undefined }),
      t.Null(),
    ]),
    preferredAppAppearance: t.Union([t.String(), t.Null()]),
    displayedInAppNotifications: t.Union([t.Record(t.String(), t.Boolean()), t.Null()]),
    groupTitlesAutoGeneration: t.Union([
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        provider: t.Optional(t.String()),
        credentialsId: t.Optional(t.String()),
        model: t.Optional(t.String()),
        prompt: t.Optional(t.String()),
      }),
      t.Null(),
    ]),
    preferredLanguage: t.Union([t.String(), t.Null()]),
    termsAcceptedAt: t.Union([t.Date(), t.Null()]),
  }),
  userUpdateResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userUpdateResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userUpdateResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userUpdateResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userUpdateResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userListApiTokensResponse200: t.Object({
    apiTokens: t.Array(t.Object({ id: t.String(), name: t.String(), createdAt: t.Date() })),
  }),
  userListApiTokensResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userListApiTokensResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userListApiTokensResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userListApiTokensResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userListApiTokensResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userCreateApiTokenBody: t.Object({ name: t.String() }),
  userCreateApiTokenResponse200: t.Object({
    apiToken: t.Object({
      id: t.String(),
      name: t.String(),
      createdAt: t.Date(),
      token: t.String(),
    }),
  }),
  userCreateApiTokenResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userCreateApiTokenResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userCreateApiTokenResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userCreateApiTokenResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userCreateApiTokenResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userDeleteApiTokenParams: t.Object({ tokenId: t.String() }),
  userDeleteApiTokenResponse200: t.Object({
    apiToken: t.Object({
      id: t.String(),
      name: t.String(),
      createdAt: t.Date(),
      token: t.String(),
      ownerId: t.String(),
    }),
  }),
  userDeleteApiTokenResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userDeleteApiTokenResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userDeleteApiTokenResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userDeleteApiTokenResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  userDeleteApiTokenResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatContinueChatProcedureParams: t.Object({
    sessionId: t.String({
      description: 'The session ID you got from the [startChat](./start-chat) response.',
    }),
  }),
  chatContinueChatProcedureBody: t.Object({
    message: t.Optional(
      t.Union([
        t.Union([
          t.Object({
            type: t.Literal('text'),
            text: t.String(),
            metadata: t.Optional(t.Object({ replyId: t.Optional(t.String()) })),
            attachedFileUrls: t.Optional(
              t.Array(t.String(), {
                description:
                  'Can only be provided if current input block is a text input block that allows attachments',
              }),
            ),
          }),
          t.Object(
            { type: t.Literal('audio'), url: t.String() },
            {
              description:
                'Can only be provided if current input block is a text input block that allows audio clips',
            },
          ),
          t.Object({ type: t.Literal('command'), command: t.String() }),
        ]),
        t.Null(),
      ]),
    ),
    textBubbleContentFormat: t.Optional(
      t.UnionEnum(['richText', 'markdown'], { default: 'richText' }),
    ),
  }),
  chatContinueChatProcedureResponse200: t.Object({
    lastMessageNewFormat: t.Optional(
      t.String({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      }),
    ),
    messages: t.Array(
      t.Intersect([
        t.Object({ id: t.String() }),
        t.Union([
          t.Object({
            type: t.Literal('text'),
            content: t.Union([
              t.Object({ type: t.Literal('richText'), richText: t.Optional(t.Unknown()) }),
              t.Object({ type: t.Literal('markdown'), markdown: t.String() }),
            ]),
          }),
          t.Object({
            type: t.Literal('image'),
            content: t.Object({
              url: t.Optional(t.String()),
              clickLink: t.Optional(
                t.Object({ url: t.Optional(t.String()), alt: t.Optional(t.String()) }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('video'),
            content: t.Object({
              url: t.Optional(t.String()),
              id: t.Optional(t.String()),
              type: t.Optional(
                t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                  default: undefined,
                }),
              ),
              height: t.Optional(t.Unknown()),
              aspectRatio: t.Optional(t.String()),
              maxWidth: t.Optional(t.String()),
              queryParamsStr: t.Optional(t.String()),
              areControlsDisplayed: t.Optional(t.Boolean()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('audio'),
            content: t.Object({
              url: t.Optional(t.String()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              height: t.Optional(t.Unknown()),
              waitForEvent: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  name: t.Optional(t.String()),
                  saveDataInVariableId: t.Optional(t.String()),
                }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('custom-embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              waitForEventFunction: t.Optional(
                t.Object({ args: t.Record(t.String(), t.Unknown()), content: t.String() }),
              ),
              initFunction: t.Object({
                args: t.Record(t.String(), t.Unknown()),
                content: t.String(),
              }),
            }),
          }),
        ]),
      ]),
    ),
    input: t.Optional(
      t.Intersect([
        t.Union([
          t.Union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('number input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  min: t.Optional(t.Unknown()),
                  max: t.Optional(t.Unknown()),
                  step: t.Optional(t.Unknown()),
                  locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                  style: t.Optional(
                    t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], { default: undefined }),
                  ),
                  currency: t.Optional(t.String()),
                  unit: t.Optional(
                    t.UnionEnum(
                      [
                        'acre',
                        'bit',
                        'byte',
                        'celsius',
                        'centimeter',
                        'day',
                        'degree',
                        'fahrenheit',
                        'fluid-ounce',
                        'foot',
                        'gallon',
                        'gigabit',
                        'gigabyte',
                        'gram',
                        'hectare',
                        'hour',
                        'inch',
                        'kilobit',
                        'kilobyte',
                        'kilogram',
                        'kilometer',
                        'liter',
                        'megabit',
                        'megabyte',
                        'meter',
                        'microsecond',
                        'mile',
                        'mile-scandinavian',
                        'milliliter',
                        'millimeter',
                        'millisecond',
                        'minute',
                        'month',
                        'nanosecond',
                        'ounce',
                        'percent',
                        'petabyte',
                        'pound',
                        'second',
                        'stone',
                        'terabit',
                        'terabyte',
                        'week',
                        'yard',
                        'year',
                      ],
                      { default: undefined },
                    ),
                  ),
                }),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('rating input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                  length: t.Optional(t.Number()),
                  startsAt: t.Optional(t.Unknown()),
                  labels: t.Optional(
                    t.Object({
                      left: t.Optional(t.String()),
                      right: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  customIcon: t.Optional(
                    t.Object({ isEnabled: t.Optional(t.Boolean()), svg: t.Optional(t.String()) }),
                  ),
                  isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                }),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ]),
        t.Object({
          prefilledValue: t.Optional(t.String()),
          runtimeOptions: t.Optional(
            t.Object({
              paymentIntentSecret: t.String(),
              amountLabel: t.String(),
              publicKey: t.String(),
            }),
          ),
        }),
      ]),
    ),
    clientSideActions: t.Optional(
      t.Array(
        t.Union([
          t.Object({
            type: t.Literal('scriptToExecute'),
            scriptToExecute: t.Object({
              content: t.String(),
              isUnsafe: t.Optional(
                t.Boolean({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                }),
              ),
              isCode: t.Optional(t.Boolean()),
              args: t.Array(
                t.Object({
                  id: t.String(),
                  value: t.Optional(
                    t.Union([
                      t.Union([
                        t.Union([t.Union([t.String(), t.Number()]), t.Boolean()]),
                        t.Array(t.Union([t.String(), t.Null()])),
                      ]),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('redirect'),
            redirect: t.Object({ url: t.Optional(t.String()), isNewTab: t.Optional(t.Boolean()) }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('chatwoot'),
            chatwoot: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('googleAnalytics'),
            googleAnalytics: t.Object({
              trackingId: t.Optional(t.String()),
              category: t.Optional(t.String()),
              action: t.Optional(t.String()),
              label: t.Optional(t.String()),
              value: t.Optional(t.Unknown()),
              sendTo: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('wait'),
            wait: t.Object({ secondsToWaitFor: t.Number() }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('setVariable'),
            setVariable: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: t.Object({
              messages: t.Array(
                t.Object({
                  content: t.Optional(t.String()),
                  role: t.Optional(
                    t.UnionEnum(['system', 'user', 'assistant'], { default: undefined }),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('httpRequestToExecute'),
            httpRequestToExecute: t.Object({
              url: t.String(),
              headers: t.Optional(t.Record(t.String(), t.String())),
              body: t.Optional(t.Unknown()),
              method: t.Optional(
                t.UnionEnum(
                  ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
                  { default: undefined },
                ),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('startPropsToInject'),
            startPropsToInject: t.Object({
              googleAnalyticsId: t.Optional(t.String()),
              pixelIds: t.Optional(t.Array(t.String())),
              gtmId: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('pixel'),
            pixel: t.Union([
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Optional(t.Not(t.Unknown())),
              }),
              LeadSchema,
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Literal('Custom'),
                name: t.Optional(t.String()),
              }),
            ]),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('stream'),
            stream: t.Literal(true),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('codeToExecute'),
            codeToExecute: t.Object({
              args: t.Record(t.String(), t.Unknown()),
              content: t.String(),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('listenForWebhook'),
            room: t.String(),
            token: t.String(),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
        ]),
        { description: 'Actions to execute on the client side' },
      ),
    ),
    logs: t.Optional(
      t.Array(
        t.Object({
          status: t.Optional(t.String()),
          description: t.String(),
          details: t.Optional(t.String()),
          context: t.Optional(t.String()),
        }),
        { description: 'Logs that were saved during the last execution' },
      ),
    ),
    dynamicTheme: t.Optional(
      t.Object(
        {
          hostAvatarUrl: t.Optional(t.String()),
          guestAvatarUrl: t.Optional(t.String()),
          backgroundUrl: t.Optional(t.String()),
        },
        {
          description:
            'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        },
      ),
    ),
    progress: t.Optional(
      t.Number({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      }),
    ),
  }),
  chatContinueChatProcedureResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatContinueChatProcedureResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatContinueChatProcedureResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatContinueChatProcedureResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatContinueChatProcedureResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartChatPreviewProcedureParams: t.Object({
    typebotId: t.String({
      description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
    }),
  }),
  chatStartChatPreviewProcedureBody: t.Object({
    sessionId: t.Optional(
      t.String({
        description:
          'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
      }),
    ),
    startFrom: t.Optional(
      t.Union([
        t.Object({ type: t.Literal('group'), groupId: t.String() }),
        t.Object({ type: t.Literal('event'), eventId: t.String() }),
      ]),
    ),
    message: t.Optional(
      t.Union(
        [
          t.Object({
            type: t.Literal('text'),
            text: t.String(),
            metadata: t.Optional(t.Object({ replyId: t.Optional(t.String()) })),
            attachedFileUrls: t.Optional(
              t.Array(t.String(), {
                description:
                  'Can only be provided if current input block is a text input block that allows attachments',
              }),
            ),
          }),
          t.Object(
            { type: t.Literal('audio'), url: t.String() },
            {
              description:
                'Can only be provided if current input block is a text input block that allows audio clips',
            },
          ),
          t.Object({ type: t.Literal('command'), command: t.String() }),
        ],
        {
          description:
            "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
        },
      ),
    ),
    isStreamEnabled: t.Optional(
      t.Boolean({
        description:
          'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
        default: false,
      }),
    ),
    isOnlyRegistering: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
        default: false,
      }),
    ),
    prefilledVariables: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
      }),
    ),
    isProgressBarEnabled: t.Optional(
      t.Boolean({
        description: 'Override whether progress tracking is enabled for this preview session.',
      }),
    ),
    textBubbleContentFormat: t.Optional(
      t.UnionEnum(['richText', 'markdown'], { default: 'richText' }),
    ),
  }),
  chatStartChatPreviewProcedureResponse200: t.Object({
    previewWebhookRoom: t.Optional(
      t.String({ description: 'Webhook channel for a preview, independent of its session ID.' }),
    ),
    sessionId: t.String({ description: 'To save and use for /continueChat requests.' }),
    typebot: t.Object({
      id: t.String(),
      version: t.Union([
        t.UnionEnum(['3', '4', '5'], { default: undefined }),
        t.UnionEnum(['6', '6.1'], { default: undefined }),
      ]),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      settings: t.Object({
        general: t.Optional(
          t.Object({
            isBrandingEnabled: t.Optional(t.Boolean()),
            isTypingEmulationEnabled: t.Optional(t.Boolean()),
            isInputPrefillEnabled: t.Optional(t.Boolean()),
            isHideQueryParamsEnabled: t.Optional(t.Boolean()),
            isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
            rememberUser: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
              }),
            ),
            systemMessages: t.Optional(
              t.Object({
                invalidMessage: t.Optional(t.String()),
                botClosed: t.Optional(t.String()),
                networkErrorTitle: t.Optional(t.String()),
                networkErrorMessage: t.Optional(t.String()),
                popupBlockedTitle: t.Optional(t.String()),
                popupBlockedDescription: t.Optional(t.String()),
                popupBlockedButtonLabel: t.Optional(t.String()),
                fileUploadError: t.Optional(t.String()),
                fileUploadSizeError: t.Optional(t.String()),
                whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        typingEmulation: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            speed: t.Optional(t.Number()),
            maxDelay: t.Optional(t.Number()),
            delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
            isDisabledOnFirstMessage: t.Optional(t.Boolean()),
          }),
        ),
      }),
      publishedAt: t.Optional(t.Date()),
    }),
    lastMessageNewFormat: t.Optional(
      t.String({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      }),
    ),
    messages: t.Array(
      t.Intersect([
        t.Object({ id: t.String() }),
        t.Union([
          t.Object({
            type: t.Literal('text'),
            content: t.Union([
              t.Object({ type: t.Literal('richText'), richText: t.Optional(t.Unknown()) }),
              t.Object({ type: t.Literal('markdown'), markdown: t.String() }),
            ]),
          }),
          t.Object({
            type: t.Literal('image'),
            content: t.Object({
              url: t.Optional(t.String()),
              clickLink: t.Optional(
                t.Object({ url: t.Optional(t.String()), alt: t.Optional(t.String()) }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('video'),
            content: t.Object({
              url: t.Optional(t.String()),
              id: t.Optional(t.String()),
              type: t.Optional(
                t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                  default: undefined,
                }),
              ),
              height: t.Optional(t.Unknown()),
              aspectRatio: t.Optional(t.String()),
              maxWidth: t.Optional(t.String()),
              queryParamsStr: t.Optional(t.String()),
              areControlsDisplayed: t.Optional(t.Boolean()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('audio'),
            content: t.Object({
              url: t.Optional(t.String()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              height: t.Optional(t.Unknown()),
              waitForEvent: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  name: t.Optional(t.String()),
                  saveDataInVariableId: t.Optional(t.String()),
                }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('custom-embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              waitForEventFunction: t.Optional(
                t.Object({ args: t.Record(t.String(), t.Unknown()), content: t.String() }),
              ),
              initFunction: t.Object({
                args: t.Record(t.String(), t.Unknown()),
                content: t.String(),
              }),
            }),
          }),
        ]),
      ]),
    ),
    input: t.Optional(
      t.Intersect([
        t.Union([
          t.Union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('number input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  min: t.Optional(t.Unknown()),
                  max: t.Optional(t.Unknown()),
                  step: t.Optional(t.Unknown()),
                  locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                  style: t.Optional(
                    t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], { default: undefined }),
                  ),
                  currency: t.Optional(t.String()),
                  unit: t.Optional(
                    t.UnionEnum(
                      [
                        'acre',
                        'bit',
                        'byte',
                        'celsius',
                        'centimeter',
                        'day',
                        'degree',
                        'fahrenheit',
                        'fluid-ounce',
                        'foot',
                        'gallon',
                        'gigabit',
                        'gigabyte',
                        'gram',
                        'hectare',
                        'hour',
                        'inch',
                        'kilobit',
                        'kilobyte',
                        'kilogram',
                        'kilometer',
                        'liter',
                        'megabit',
                        'megabyte',
                        'meter',
                        'microsecond',
                        'mile',
                        'mile-scandinavian',
                        'milliliter',
                        'millimeter',
                        'millisecond',
                        'minute',
                        'month',
                        'nanosecond',
                        'ounce',
                        'percent',
                        'petabyte',
                        'pound',
                        'second',
                        'stone',
                        'terabit',
                        'terabyte',
                        'week',
                        'yard',
                        'year',
                      ],
                      { default: undefined },
                    ),
                  ),
                }),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('rating input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                  length: t.Optional(t.Number()),
                  startsAt: t.Optional(t.Unknown()),
                  labels: t.Optional(
                    t.Object({
                      left: t.Optional(t.String()),
                      right: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  customIcon: t.Optional(
                    t.Object({ isEnabled: t.Optional(t.Boolean()), svg: t.Optional(t.String()) }),
                  ),
                  isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                }),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ]),
        t.Object({
          prefilledValue: t.Optional(t.String()),
          runtimeOptions: t.Optional(
            t.Object({
              paymentIntentSecret: t.String(),
              amountLabel: t.String(),
              publicKey: t.String(),
            }),
          ),
        }),
      ]),
    ),
    clientSideActions: t.Optional(
      t.Array(
        t.Union([
          t.Object({
            type: t.Literal('scriptToExecute'),
            scriptToExecute: t.Object({
              content: t.String(),
              isUnsafe: t.Optional(
                t.Boolean({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                }),
              ),
              isCode: t.Optional(t.Boolean()),
              args: t.Array(
                t.Object({
                  id: t.String(),
                  value: t.Optional(
                    t.Union([
                      t.Union([
                        t.Union([t.Union([t.String(), t.Number()]), t.Boolean()]),
                        t.Array(t.Union([t.String(), t.Null()])),
                      ]),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('redirect'),
            redirect: t.Object({ url: t.Optional(t.String()), isNewTab: t.Optional(t.Boolean()) }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('chatwoot'),
            chatwoot: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('googleAnalytics'),
            googleAnalytics: t.Object({
              trackingId: t.Optional(t.String()),
              category: t.Optional(t.String()),
              action: t.Optional(t.String()),
              label: t.Optional(t.String()),
              value: t.Optional(t.Unknown()),
              sendTo: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('wait'),
            wait: t.Object({ secondsToWaitFor: t.Number() }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('setVariable'),
            setVariable: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: t.Object({
              messages: t.Array(
                t.Object({
                  content: t.Optional(t.String()),
                  role: t.Optional(
                    t.UnionEnum(['system', 'user', 'assistant'], { default: undefined }),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('httpRequestToExecute'),
            httpRequestToExecute: t.Object({
              url: t.String(),
              headers: t.Optional(t.Record(t.String(), t.String())),
              body: t.Optional(t.Unknown()),
              method: t.Optional(
                t.UnionEnum(
                  ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
                  { default: undefined },
                ),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('startPropsToInject'),
            startPropsToInject: t.Object({
              googleAnalyticsId: t.Optional(t.String()),
              pixelIds: t.Optional(t.Array(t.String())),
              gtmId: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('pixel'),
            pixel: t.Union([
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Optional(t.Not(t.Unknown())),
              }),
              LeadSchema,
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Literal('Custom'),
                name: t.Optional(t.String()),
              }),
            ]),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('stream'),
            stream: t.Literal(true),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('codeToExecute'),
            codeToExecute: t.Object({
              args: t.Record(t.String(), t.Unknown()),
              content: t.String(),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('listenForWebhook'),
            room: t.String(),
            token: t.String(),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
        ]),
        { description: 'Actions to execute on the client side' },
      ),
    ),
    logs: t.Optional(
      t.Array(
        t.Object({
          status: t.Optional(t.String()),
          description: t.String(),
          details: t.Optional(t.String()),
          context: t.Optional(t.String()),
        }),
        { description: 'Logs that were saved during the last execution' },
      ),
    ),
    dynamicTheme: t.Optional(
      t.Object(
        {
          hostAvatarUrl: t.Optional(t.String()),
          guestAvatarUrl: t.Optional(t.String()),
          backgroundUrl: t.Optional(t.String()),
        },
        {
          description:
            'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        },
      ),
    ),
    progress: t.Optional(
      t.Number({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      }),
    ),
  }),
  chatStartChatPreviewProcedureResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartChatPreviewProcedureResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartChatPreviewProcedureResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartChatPreviewProcedureResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartChatPreviewProcedureResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartTemplatePreviewChatProcedureParams: t.Object({ templateSlug: t.String() }),
  chatStartTemplatePreviewChatProcedureBody: t.Object({
    sessionId: t.Optional(
      t.String({
        description:
          'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
      }),
    ),
    startFrom: t.Optional(
      t.Union([
        t.Object({ type: t.Literal('group'), groupId: t.String() }),
        t.Object({ type: t.Literal('event'), eventId: t.String() }),
      ]),
    ),
    message: t.Optional(
      t.Union(
        [
          t.Object({
            type: t.Literal('text'),
            text: t.String(),
            metadata: t.Optional(t.Object({ replyId: t.Optional(t.String()) })),
            attachedFileUrls: t.Optional(
              t.Array(t.String(), {
                description:
                  'Can only be provided if current input block is a text input block that allows attachments',
              }),
            ),
          }),
          t.Object(
            { type: t.Literal('audio'), url: t.String() },
            {
              description:
                'Can only be provided if current input block is a text input block that allows audio clips',
            },
          ),
          t.Object({ type: t.Literal('command'), command: t.String() }),
        ],
        {
          description:
            "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
        },
      ),
    ),
    isStreamEnabled: t.Optional(
      t.Boolean({
        description:
          'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
        default: false,
      }),
    ),
    isOnlyRegistering: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
        default: false,
      }),
    ),
    prefilledVariables: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
      }),
    ),
    textBubbleContentFormat: t.Optional(
      t.UnionEnum(['richText', 'markdown'], { default: 'richText' }),
    ),
  }),
  chatStartTemplatePreviewChatProcedureResponse200: t.Object({
    previewWebhookRoom: t.Optional(
      t.String({ description: 'Webhook channel for a preview, independent of its session ID.' }),
    ),
    sessionId: t.String({ description: 'To save and use for /continueChat requests.' }),
    typebot: t.Object({
      id: t.String(),
      version: t.Union([
        t.UnionEnum(['3', '4', '5'], { default: undefined }),
        t.UnionEnum(['6', '6.1'], { default: undefined }),
      ]),
      theme: t.Object({
        general: t.Optional(
          t.Object({
            font: t.Optional(
              t.Union([
                t.String(),
                t.Union([
                  GoogleSchema,
                  t.Object({
                    type: t.Literal('Custom'),
                    family: t.Optional(t.String()),
                    css: t.Optional(t.String()),
                    url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
                  }),
                ]),
              ]),
            ),
            background: t.Optional(
              t.Object({
                type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
                content: t.Optional(t.String()),
              }),
            ),
            progressBar: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                color: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
                thickness: t.Optional(t.Number()),
                position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
              }),
            ),
          }),
        ),
        chat: t.Optional(
          t.Object({
            container: t.Optional(
              t.Object({
                maxWidth: t.Optional(t.String()),
                maxHeight: t.Optional(t.String()),
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            hostAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            guestAvatar: t.Optional(
              t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
            ),
            hostBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            guestBubbles: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            buttons: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
              }),
            ),
            inputs: t.Optional(
              t.Object({
                backgroundColor: t.Optional(t.String()),
                color: t.Optional(t.String()),
                blur: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                shadow: t.Optional(
                  t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
                ),
                border: t.Optional(
                  t.Object({
                    thickness: t.Optional(t.Number()),
                    color: t.Optional(t.String()),
                    roundeness: t.Optional(
                      t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                    ),
                    customRoundeness: t.Optional(t.Number()),
                    opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  }),
                ),
                placeholderColor: t.Optional(t.String()),
              }),
            ),
            roundness: t.Optional(
              t.UnionEnum(['none', 'medium', 'large'], {
                description: 'Deprecated, use `container.border.roundeness` instead',
                default: undefined,
              }),
            ),
            buttonsInput: t.Optional(
              t.Object({
                layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
              }),
            ),
          }),
        ),
        customCss: t.Optional(t.String()),
      }),
      settings: t.Object({
        general: t.Optional(
          t.Object({
            isBrandingEnabled: t.Optional(t.Boolean()),
            isTypingEmulationEnabled: t.Optional(t.Boolean()),
            isInputPrefillEnabled: t.Optional(t.Boolean()),
            isHideQueryParamsEnabled: t.Optional(t.Boolean()),
            isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
            rememberUser: t.Optional(
              t.Object({
                isEnabled: t.Optional(t.Boolean()),
                storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
              }),
            ),
            systemMessages: t.Optional(
              t.Object({
                invalidMessage: t.Optional(t.String()),
                botClosed: t.Optional(t.String()),
                networkErrorTitle: t.Optional(t.String()),
                networkErrorMessage: t.Optional(t.String()),
                popupBlockedTitle: t.Optional(t.String()),
                popupBlockedDescription: t.Optional(t.String()),
                popupBlockedButtonLabel: t.Optional(t.String()),
                fileUploadError: t.Optional(t.String()),
                fileUploadSizeError: t.Optional(t.String()),
                whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        typingEmulation: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            speed: t.Optional(t.Number()),
            maxDelay: t.Optional(t.Number()),
            delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
            isDisabledOnFirstMessage: t.Optional(t.Boolean()),
          }),
        ),
      }),
      publishedAt: t.Optional(t.Date()),
    }),
    lastMessageNewFormat: t.Optional(
      t.String({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      }),
    ),
    messages: t.Array(
      t.Intersect([
        t.Object({ id: t.String() }),
        t.Union([
          t.Object({
            type: t.Literal('text'),
            content: t.Union([
              t.Object({ type: t.Literal('richText'), richText: t.Optional(t.Unknown()) }),
              t.Object({ type: t.Literal('markdown'), markdown: t.String() }),
            ]),
          }),
          t.Object({
            type: t.Literal('image'),
            content: t.Object({
              url: t.Optional(t.String()),
              clickLink: t.Optional(
                t.Object({ url: t.Optional(t.String()), alt: t.Optional(t.String()) }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('video'),
            content: t.Object({
              url: t.Optional(t.String()),
              id: t.Optional(t.String()),
              type: t.Optional(
                t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], {
                  default: undefined,
                }),
              ),
              height: t.Optional(t.Unknown()),
              aspectRatio: t.Optional(t.String()),
              maxWidth: t.Optional(t.String()),
              queryParamsStr: t.Optional(t.String()),
              areControlsDisplayed: t.Optional(t.Boolean()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('audio'),
            content: t.Object({
              url: t.Optional(t.String()),
              isAutoplayEnabled: t.Optional(t.Boolean()),
            }),
          }),
          t.Object({
            type: t.Literal('embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              height: t.Optional(t.Unknown()),
              waitForEvent: t.Optional(
                t.Object({
                  isEnabled: t.Optional(t.Boolean()),
                  name: t.Optional(t.String()),
                  saveDataInVariableId: t.Optional(t.String()),
                }),
              ),
            }),
          }),
          t.Object({
            type: t.Literal('custom-embed'),
            content: t.Object({
              url: t.Optional(t.String()),
              waitForEventFunction: t.Optional(
                t.Object({ args: t.Record(t.String(), t.Unknown()), content: t.String() }),
              ),
              initFunction: t.Object({
                args: t.Record(t.String(), t.Unknown()),
                content: t.String(),
              }),
            }),
          }),
        ]),
      ]),
    ),
    input: t.Optional(
      t.Intersect([
        t.Union([
          t.Union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('number input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  min: t.Optional(t.Unknown()),
                  max: t.Optional(t.Unknown()),
                  step: t.Optional(t.Unknown()),
                  locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
                  style: t.Optional(
                    t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], { default: undefined }),
                  ),
                  currency: t.Optional(t.String()),
                  unit: t.Optional(
                    t.UnionEnum(
                      [
                        'acre',
                        'bit',
                        'byte',
                        'celsius',
                        'centimeter',
                        'day',
                        'degree',
                        'fahrenheit',
                        'fluid-ounce',
                        'foot',
                        'gallon',
                        'gigabit',
                        'gigabyte',
                        'gram',
                        'hectare',
                        'hour',
                        'inch',
                        'kilobit',
                        'kilobyte',
                        'kilogram',
                        'kilometer',
                        'liter',
                        'megabit',
                        'megabyte',
                        'meter',
                        'microsecond',
                        'mile',
                        'mile-scandinavian',
                        'milliliter',
                        'millimeter',
                        'millisecond',
                        'minute',
                        'month',
                        'nanosecond',
                        'ounce',
                        'percent',
                        'petabyte',
                        'pound',
                        'second',
                        'stone',
                        'terabit',
                        'terabyte',
                        'week',
                        'yard',
                        'year',
                      ],
                      { default: undefined },
                    ),
                  ),
                }),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('rating input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
                  length: t.Optional(t.Number()),
                  startsAt: t.Optional(t.Unknown()),
                  labels: t.Optional(
                    t.Object({
                      left: t.Optional(t.String()),
                      right: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                    }),
                  ),
                  customIcon: t.Optional(
                    t.Object({ isEnabled: t.Optional(t.Boolean()), svg: t.Optional(t.String()) }),
                  ),
                  isOneClickSubmitEnabled: t.Optional(t.Boolean()),
                }),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['OR', 'AND'], { default: undefined }),
                          ),
                          comparisons: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.Optional(t.Unknown()),
                                variableId: t.Optional(t.Unknown()),
                                comparisonOperator: t.Optional(t.Unknown()),
                                value: t.Optional(t.Unknown()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ]),
        t.Object({
          prefilledValue: t.Optional(t.String()),
          runtimeOptions: t.Optional(
            t.Object({
              paymentIntentSecret: t.String(),
              amountLabel: t.String(),
              publicKey: t.String(),
            }),
          ),
        }),
      ]),
    ),
    clientSideActions: t.Optional(
      t.Array(
        t.Union([
          t.Object({
            type: t.Literal('scriptToExecute'),
            scriptToExecute: t.Object({
              content: t.String(),
              isUnsafe: t.Optional(
                t.Boolean({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                }),
              ),
              isCode: t.Optional(t.Boolean()),
              args: t.Array(
                t.Object({
                  id: t.String(),
                  value: t.Optional(
                    t.Union([
                      t.Union([
                        t.Union([t.Union([t.String(), t.Number()]), t.Boolean()]),
                        t.Array(t.Union([t.String(), t.Null()])),
                      ]),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('redirect'),
            redirect: t.Object({ url: t.Optional(t.String()), isNewTab: t.Optional(t.Boolean()) }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('chatwoot'),
            chatwoot: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('googleAnalytics'),
            googleAnalytics: t.Object({
              trackingId: t.Optional(t.String()),
              category: t.Optional(t.String()),
              action: t.Optional(t.String()),
              label: t.Optional(t.String()),
              value: t.Optional(t.Unknown()),
              sendTo: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('wait'),
            wait: t.Object({ secondsToWaitFor: t.Number() }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('setVariable'),
            setVariable: t.Object({
              scriptToExecute: t.Object({
                content: t.String(),
                isUnsafe: t.Optional(
                  t.Boolean({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  }),
                ),
                isCode: t.Optional(t.Boolean()),
                args: t.Array(
                  t.Object({
                    id: t.String(),
                    value: t.Optional(
                      t.Union([
                        t.Union([
                          t.Union([t.Union([t.Unknown(), t.Unknown()]), t.Boolean()]),
                          t.Array(t.Union([t.String(), t.Null()])),
                        ]),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: t.Object({
              messages: t.Array(
                t.Object({
                  content: t.Optional(t.String()),
                  role: t.Optional(
                    t.UnionEnum(['system', 'user', 'assistant'], { default: undefined }),
                  ),
                }),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('httpRequestToExecute'),
            httpRequestToExecute: t.Object({
              url: t.String(),
              headers: t.Optional(t.Record(t.String(), t.String())),
              body: t.Optional(t.Unknown()),
              method: t.Optional(
                t.UnionEnum(
                  ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
                  { default: undefined },
                ),
              ),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('startPropsToInject'),
            startPropsToInject: t.Object({
              googleAnalyticsId: t.Optional(t.String()),
              pixelIds: t.Optional(t.Array(t.String())),
              gtmId: t.Optional(t.String()),
              customHeadCode: t.Optional(t.String()),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('pixel'),
            pixel: t.Union([
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Optional(t.Not(t.Unknown())),
              }),
              LeadSchema,
              t.Object({
                pixelId: t.Optional(t.String()),
                isInitSkip: t.Optional(t.Boolean()),
                params: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String(),
                      key: t.Optional(t.String()),
                      value: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
                eventType: t.Literal('Custom'),
                name: t.Optional(t.String()),
              }),
            ]),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('stream'),
            stream: t.Literal(true),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('codeToExecute'),
            codeToExecute: t.Object({
              args: t.Record(t.String(), t.Unknown()),
              content: t.String(),
            }),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
          t.Object({
            type: t.Literal('listenForWebhook'),
            room: t.String(),
            token: t.String(),
            lastBubbleBlockId: t.Optional(t.String()),
            expectsDedicatedReply: t.Optional(t.Boolean()),
          }),
        ]),
        { description: 'Actions to execute on the client side' },
      ),
    ),
    logs: t.Optional(
      t.Array(
        t.Object({
          status: t.Optional(t.String()),
          description: t.String(),
          details: t.Optional(t.String()),
          context: t.Optional(t.String()),
        }),
        { description: 'Logs that were saved during the last execution' },
      ),
    ),
    dynamicTheme: t.Optional(
      t.Object(
        {
          hostAvatarUrl: t.Optional(t.String()),
          guestAvatarUrl: t.Optional(t.String()),
          backgroundUrl: t.Optional(t.String()),
        },
        {
          description:
            'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        },
      ),
    ),
    progress: t.Optional(
      t.Number({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      }),
    ),
  }),
  chatStartTemplatePreviewChatProcedureResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartTemplatePreviewChatProcedureResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartTemplatePreviewChatProcedureResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartTemplatePreviewChatProcedureResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  chatStartTemplatePreviewChatProcedureResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingGetUsageQuery: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  billingGetUsageResponse200: t.Object({ totalChatsUsed: t.Number(), resetsAt: t.Date() }),
  billingGetUsageResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingGetUsageResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingGetUsageResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingGetUsageResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingGetUsageResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingListInvoicesQuery: t.Object({
    workspaceId: t.String({
      description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
    }),
  }),
  billingListInvoicesResponse200: t.Object({
    invoices: t.Array(
      t.Object({
        id: t.String(),
        url: t.String(),
        amount: t.Number(),
        currency: t.String(),
        date: t.Union([t.Number(), t.Null()]),
      }),
    ),
  }),
  billingListInvoicesResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingListInvoicesResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingListInvoicesResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingListInvoicesResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  billingListInvoicesResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
