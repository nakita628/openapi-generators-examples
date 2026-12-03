import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StartSchema,
  TextSchema,
  ImageSchema,
  VideoSchema,
  EmbedSchema,
  AudioSchema,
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
  ChatwootSchema,
  GoogleAnalyticsSchema,
  OpenaiSchema,
  CreateImageSchema,
  CreateSpeechSchema,
  EmailSchema,
  PixelSchema,
  LeadSchema,
  GoogleSheetsSchema,
  InsertARowSchema,
  MakeComSchema,
  PabblySchema,
  ZapierSchema,
  AskAssistantSchema,
  AskModelSchema,
  GenerateVariablesSchema,
  CreateTranscriptionSchema,
  CalComSchema,
  ChatNodeSchema,
  QrCodeSchema,
  DifyAiSchema,
  QueryKnowledgeBaseSchema,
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
  GetUsersSchema,
  SendChatMessageSchema,
  GmailSchema,
  GoogleSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/typebots/:typebotId/linkedTypebots',
    describeRoute({
      operationId: 'getLinkedTypebots',
      summary: 'Get linked typebots',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebots: z.array(
                    z.union([
                      z.object({
                        version: z.enum(['3', '4', '5']),
                        groups: z.array(
                          z.object({
                            id: z.string(),
                            title: z.string(),
                            graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                            blocks: z.array(
                              z.union([
                                StartSchema,
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('text'),
                                    content: z
                                      .object({
                                        html: z.any().exactOptional(),
                                        richText: z.any().exactOptional(),
                                        plainText: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ImageSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('video'),
                                    content: z
                                      .object({
                                        url: z.any().exactOptional(),
                                        id: z.any().exactOptional(),
                                        type: z.any().exactOptional(),
                                        height: z.any().exactOptional(),
                                        aspectRatio: z.any().exactOptional(),
                                        maxWidth: z.any().exactOptional(),
                                        queryParamsStr: z.any().exactOptional(),
                                        areControlsDisplayed: z.any().exactOptional(),
                                        isAutoplayEnabled: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('embed'),
                                    content: z
                                      .object({
                                        url: z.any().exactOptional(),
                                        height: z.any().exactOptional(),
                                        waitForEvent: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  AudioSchema,
                                ]),
                                z.union([
                                  TextInputSchema,
                                  EmailInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('number input'),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        labels: z.any().exactOptional(),
                                        min: z.any().exactOptional(),
                                        max: z.any().exactOptional(),
                                        step: z.any().exactOptional(),
                                        locale: z.any().exactOptional(),
                                        style: z.any().exactOptional(),
                                        currency: z.any().exactOptional(),
                                        unit: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  UrlInputSchema,
                                  PhoneNumberInputSchema,
                                  DateInputSchema,
                                  TimeInputSchema,
                                  PaymentInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('rating input'),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        buttonType: z.any().exactOptional(),
                                        length: z.any().exactOptional(),
                                        startsAt: z.any().exactOptional(),
                                        labels: z.any().exactOptional(),
                                        customIcon: z.any().exactOptional(),
                                        isOneClickSubmitEnabled: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  CardsSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('choice input'),
                                    items: z.array(z.union([z.any(), z.null()])),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        isMultipleChoice: z.any().exactOptional(),
                                        buttonLabel: z.any().exactOptional(),
                                        dynamicVariableId: z.any().exactOptional(),
                                        isSearchable: z.any().exactOptional(),
                                        searchInputPlaceholder: z.any().exactOptional(),
                                        areInitialSearchButtonsVisible: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('file input'),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        isRequired: z.any().exactOptional(),
                                        isMultipleAllowed: z.any().exactOptional(),
                                        labels: z.any().exactOptional(),
                                        allowedFileTypes: z.any().exactOptional(),
                                        capture: z.any().exactOptional(),
                                        sizeLimit: z.any().exactOptional(),
                                        visibility: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('picture choice input'),
                                    items: z.array(z.union([z.any(), z.null()])),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        isMultipleChoice: z.any().exactOptional(),
                                        isSearchable: z.any().exactOptional(),
                                        buttonLabel: z.any().exactOptional(),
                                        searchInputPlaceholder: z.any().exactOptional(),
                                        dynamicItems: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                ]),
                                z.union([
                                  CodeSchema,
                                  RedirectSchema,
                                  SetVariableSchema,
                                  TypebotLinkSchema,
                                  WaitSchema,
                                  JumpSchema,
                                  ReturnSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Condition'),
                                    items: z.array(z.union([z.any(), z.null()])),
                                    options: z.any().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('AB test'),
                                    items: z.tuple([
                                      z.union([z.any(), z.null()]),
                                      z.union([z.any(), z.null()]),
                                    ]),
                                    options: z
                                      .object({ aPercent: z.any().exactOptional() })
                                      .exactOptional(),
                                  }),
                                ]),
                                z.union([
                                  ChatwootSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Analytics'),
                                    options: z
                                      .object({
                                        trackingId: z.any().exactOptional(),
                                        category: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        label: z.any().exactOptional(),
                                        value: z.any().exactOptional(),
                                        sendTo: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('OpenAI'),
                                    options: z
                                      .union([z.any(), z.any(), z.any(), z.any()])
                                      .exactOptional(),
                                  }),
                                  EmailSchema,
                                  PixelSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Sheets'),
                                    options: z
                                      .union([z.any(), z.any(), z.any(), z.any()])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Make.com'),
                                    options: z
                                      .object({
                                        variablesForTest: z.any().exactOptional(),
                                        responseVariableMapping: z.any().exactOptional(),
                                        isCustomBody: z.any().exactOptional(),
                                        isExecutedOnClient: z.any().exactOptional(),
                                        webhook: z.any().exactOptional(),
                                        timeout: z.any().exactOptional(),
                                        proxyCredentialsId: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Pabbly'),
                                    options: z
                                      .object({
                                        variablesForTest: z.any().exactOptional(),
                                        responseVariableMapping: z.any().exactOptional(),
                                        isCustomBody: z.any().exactOptional(),
                                        isExecutedOnClient: z.any().exactOptional(),
                                        webhook: z.any().exactOptional(),
                                        timeout: z.any().exactOptional(),
                                        proxyCredentialsId: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z
                                      .literal('Webhook')
                                      .meta({ description: 'Legacy name for HTTP Request block' }),
                                    options: z
                                      .object({
                                        variablesForTest: z.any().exactOptional(),
                                        responseVariableMapping: z.any().exactOptional(),
                                        isCustomBody: z.any().exactOptional(),
                                        isExecutedOnClient: z.any().exactOptional(),
                                        webhook: z.any().exactOptional(),
                                        timeout: z.any().exactOptional(),
                                        proxyCredentialsId: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Zapier'),
                                    options: z
                                      .object({
                                        variablesForTest: z.any().exactOptional(),
                                        responseVariableMapping: z.any().exactOptional(),
                                        isCustomBody: z.any().exactOptional(),
                                        isExecutedOnClient: z.any().exactOptional(),
                                        webhook: z.any().exactOptional(),
                                        timeout: z.any().exactOptional(),
                                        proxyCredentialsId: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                ]),
                              ]),
                            ),
                          }),
                        ),
                        variables: z.array(
                          z.object({
                            id: z.string(),
                            name: z.string(),
                            isSessionVariable: z.boolean().exactOptional(),
                            value: z
                              .union([
                                z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                                z.null(),
                              ])
                              .exactOptional(),
                          }),
                        ),
                        name: z.string(),
                      }),
                      z.object({
                        version: z.enum(['6', '6.1']),
                        groups: z.array(
                          z.object({
                            id: z.string(),
                            title: z.string(),
                            graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                            blocks: z.array(
                              z.union([
                                StartSchema,
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('text'),
                                    content: z
                                      .object({
                                        html: z.any().exactOptional(),
                                        richText: z.any().exactOptional(),
                                        plainText: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ImageSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('video'),
                                    content: z
                                      .object({
                                        url: z.any().exactOptional(),
                                        id: z.any().exactOptional(),
                                        type: z.any().exactOptional(),
                                        height: z.any().exactOptional(),
                                        aspectRatio: z.any().exactOptional(),
                                        maxWidth: z.any().exactOptional(),
                                        queryParamsStr: z.any().exactOptional(),
                                        areControlsDisplayed: z.any().exactOptional(),
                                        isAutoplayEnabled: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('embed'),
                                    content: z
                                      .object({
                                        url: z.any().exactOptional(),
                                        height: z.any().exactOptional(),
                                        waitForEvent: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  AudioSchema,
                                ]),
                                z.union([
                                  TextInputSchema,
                                  EmailInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('number input'),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        labels: z.any().exactOptional(),
                                        min: z.any().exactOptional(),
                                        max: z.any().exactOptional(),
                                        step: z.any().exactOptional(),
                                        locale: z.any().exactOptional(),
                                        style: z.any().exactOptional(),
                                        currency: z.any().exactOptional(),
                                        unit: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  UrlInputSchema,
                                  PhoneNumberInputSchema,
                                  DateInputSchema,
                                  TimeInputSchema,
                                  PaymentInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('rating input'),
                                    options: z
                                      .object({
                                        variableId: z.any().exactOptional(),
                                        buttonType: z.any().exactOptional(),
                                        length: z.any().exactOptional(),
                                        startsAt: z.any().exactOptional(),
                                        labels: z.any().exactOptional(),
                                        customIcon: z.any().exactOptional(),
                                        isOneClickSubmitEnabled: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  CardsSchema,
                                  ChoiceInputSchema,
                                  FileInputSchema,
                                  PictureChoiceInputSchema,
                                ]),
                                z.union([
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
                                z.union([
                                  ChatwootSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Analytics'),
                                    options: z
                                      .object({
                                        trackingId: z.any().exactOptional(),
                                        category: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        label: z.any().exactOptional(),
                                        value: z.any().exactOptional(),
                                        sendTo: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('OpenAI'),
                                    options: z
                                      .union([z.any(), z.any(), z.any(), z.any()])
                                      .exactOptional(),
                                  }),
                                  EmailSchema,
                                  PixelSchema,
                                  GoogleSheetsSchema,
                                  MakeComSchema,
                                  PabblySchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z
                                      .literal('Webhook')
                                      .meta({ description: 'Legacy name for HTTP Request block' }),
                                    options: z
                                      .object({
                                        variablesForTest: z.any().exactOptional(),
                                        responseVariableMapping: z.any().exactOptional(),
                                        isCustomBody: z.any().exactOptional(),
                                        isExecutedOnClient: z.any().exactOptional(),
                                        webhook: z.any().exactOptional(),
                                        timeout: z.any().exactOptional(),
                                        proxyCredentialsId: z.any().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ZapierSchema,
                                ]),
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('openai'),
                                    options: z
                                      .union([
                                        z.any(),
                                        z.any(),
                                        z.any(),
                                        z.any(),
                                        z.any(),
                                        z.any(),
                                        z.any(),
                                      ])
                                      .exactOptional(),
                                  }),
                                  CalComSchema,
                                  ChatNodeSchema,
                                  QrCodeSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('dify-ai'),
                                    options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('mistral'),
                                    options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                                  }),
                                  ElevenlabsSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('anthropic'),
                                    options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('together-ai'),
                                    options: z.union([z.any(), z.any()]).exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('open-router'),
                                    options: z.union([z.any(), z.any()]).exactOptional(),
                                  }),
                                  NocodbSchema,
                                  SegmentSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('groq'),
                                    options: z.union([z.any(), z.any()]).exactOptional(),
                                  }),
                                  ZendeskSchema,
                                  PosthogSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('perplexity'),
                                    options: z.union([z.any(), z.any()]).exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('deepseek'),
                                    options: z.union([z.any(), z.any()]).exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('blink'),
                                    options: z
                                      .union([z.any(), z.any(), z.any(), z.any(), z.any()])
                                      .exactOptional(),
                                  }),
                                  GmailSchema,
                                ]),
                              ]),
                            ),
                          }),
                        ),
                        variables: z.array(
                          z.object({
                            id: z.string(),
                            name: z.string(),
                            isSessionVariable: z.boolean().exactOptional(),
                            value: z
                              .union([
                                z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                                z.null(),
                              ])
                              .exactOptional(),
                          }),
                        ),
                        name: z.string(),
                      }),
                    ]),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    describeRoute({
      operationId: 'analytics-getInDepthAnalyticsData',
      summary: 'List total answers in blocks and off-default paths visited edges',
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalAnswers: z.array(
                    z.object({
                      blockId: z.string(),
                      itemId: z.string().exactOptional(),
                      total: z.number(),
                    }),
                  ),
                  offDefaultPathVisitedEdges: z.array(
                    z.object({
                      id: z.string(),
                      total: z.number(),
                      to: z.union([
                        z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                        z.null(),
                      ]),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    validator(
      'query',
      z.object({
        timeFilter: z
          .enum([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ])
          .default('last7Days')
          .exactOptional(),
        timeZone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/stats',
    describeRoute({
      operationId: 'analytics-getStats',
      summary: 'Get results stats',
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  stats: z.object({
                    totalViews: z.number(),
                    totalStarts: z.number(),
                    totalCompleted: z.number(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    validator(
      'query',
      z.object({
        timeFilter: z
          .enum([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ])
          .default('last7Days')
          .exactOptional(),
        timeZone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId/spaces/:spaceId',
    describeRoute({
      operationId: 'spaces.patch',
      summary: 'Update a space',
      tags: ['Space'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.union([z.any(), z.any()])) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ workspaceId: z.string().min(1), spaceId: z.string().min(1) })),
    validator(
      'json',
      z.strictObject({
        name: z
          .union([z.any().refine((val) => typeof val !== 'string' || val.length >= 1), z.null()])
          .exactOptional(),
        icon: z
          .union([z.union([z.union([z.string(), z.string()]), z.null()]), z.null()])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces',
    describeRoute({
      operationId: 'workspace-listWorkspaces',
      summary: 'List workspaces',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  workspaces: z.array(
                    z.object({
                      id: z.string(),
                      name: z.string(),
                      icon: z.union([z.string(), z.null()]),
                      plan: z.enum([
                        'FREE',
                        'STARTER',
                        'PRO',
                        'LIFETIME',
                        'OFFERED',
                        'CUSTOM',
                        'UNLIMITED',
                        'ENTERPRISE',
                      ]),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces',
    describeRoute({
      operationId: 'workspace-createWorkspace',
      summary: 'Create workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  workspace: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    name: z.string(),
                    icon: z.union([z.string(), z.null()]),
                    plan: z.enum([
                      'FREE',
                      'STARTER',
                      'PRO',
                      'LIFETIME',
                      'OFFERED',
                      'CUSTOM',
                      'UNLIMITED',
                      'ENTERPRISE',
                    ]),
                    stripeId: z.union([z.string(), z.null()]),
                    settings: z.union([z.object({}), z.null()]),
                    isSuspended: z.boolean(),
                    isPastDue: z.boolean(),
                    isVerified: z.union([z.boolean(), z.null()]),
                    chatsHardLimit: z.union([z.number(), z.null()]),
                    lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', z.object({ icon: z.string().exactOptional(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspace-getWorkspace',
      summary: 'Get workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  workspace: z.union([
                    z.object({
                      id: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                      updatedAt: z.iso.datetime({ offset: true }),
                      name: z.string(),
                      icon: z.union([z.string(), z.null()]),
                      plan: z.enum([
                        'FREE',
                        'STARTER',
                        'PRO',
                        'LIFETIME',
                        'OFFERED',
                        'CUSTOM',
                        'UNLIMITED',
                        'ENTERPRISE',
                      ]),
                      stripeId: z.union([z.string(), z.null()]),
                      settings: z.union([z.object({}), z.null()]),
                      customChatsLimit: z.union([z.number(), z.null()]),
                      customSeatsLimit: z.union([z.number(), z.null()]),
                      isSuspended: z.boolean(),
                      isPastDue: z.boolean(),
                      isVerified: z.union([z.boolean(), z.null()]),
                      chatsHardLimit: z.union([z.number(), z.null()]),
                      lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
                    }),
                    z.object({
                      id: z.string(),
                      name: z.string(),
                      icon: z.union([z.string(), z.null()]),
                      plan: z.enum([
                        'FREE',
                        'STARTER',
                        'PRO',
                        'LIFETIME',
                        'OFFERED',
                        'CUSTOM',
                        'UNLIMITED',
                        'ENTERPRISE',
                      ]),
                      isSuspended: z.boolean(),
                      isPastDue: z.boolean(),
                      isVerified: z.union([z.boolean(), z.null()]),
                    }),
                  ]),
                  currentUserMode: z.enum(['read', 'write', 'guest']),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspace-deleteWorkspace',
      summary: 'Delete workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspace-updateWorkspace',
      summary: 'Update workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  workspace: z.object({ name: z.string(), icon: z.union([z.string(), z.null()]) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    validator(
      'json',
      z.object({ name: z.string().exactOptional(), icon: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    describeRoute({
      operationId: 'workspace-listMembersInWorkspace',
      summary: 'List members in workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  members: z.array(
                    z.object({
                      workspaceId: z.string(),
                      userId: z.string(),
                      user: z.object({
                        name: z.union([z.string(), z.null()]),
                        email: z.union([z.string(), z.null()]),
                        image: z.union([z.string(), z.null()]),
                      }),
                      role: z.enum(['ADMIN', 'MEMBER', 'GUEST']),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/invitations',
    describeRoute({
      operationId: 'workspace.listInvitationsInWorkspace',
      summary: 'List invitations in workspace',
      tags: ['Workspace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  invitations: z.array(
                    z.object({
                      id: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                      updatedAt: z.iso.datetime({ offset: true }),
                      email: z.string(),
                      type: z.enum(['ADMIN', 'MEMBER', 'GUEST']),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots',
    describeRoute({
      operationId: 'typebot-listTypebots',
      summary: 'List typebots',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebots: z.array(
                    z.object({
                      name: z.string(),
                      icon: z.union([z.string(), z.null()]),
                      id: z.string(),
                      spaceId: z.union([z.string(), z.null()]),
                      createdAt: z.iso.datetime({ offset: true }),
                      publishedTypebotId: z.string().exactOptional(),
                      accessRight: z.enum(['read', 'write', 'guest']),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        folderId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots',
    describeRoute({
      operationId: 'typebot-createTypebot',
      summary: 'Create a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebot: z.object({
                    version: z.enum(['6', '6.1']),
                    id: z.string(),
                    name: z.string(),
                    events: z.tuple([
                      z.object({
                        id: z.string(),
                        outgoingEdgeId: z.string().exactOptional(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        type: z.literal('start'),
                      }),
                    ]),
                    groups: z.array(
                      z.object({
                        id: z.string(),
                        title: z.string(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        blocks: z.array(
                          z.union([
                            StartSchema,
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('text'),
                                content: z
                                  .object({
                                    html: z.string().exactOptional(),
                                    richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                    plainText: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ImageSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('video'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    id: z.string().exactOptional(),
                                    type: z
                                      .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                      .exactOptional(),
                                    height: z.any().exactOptional(),
                                    aspectRatio: z.string().exactOptional(),
                                    maxWidth: z.string().exactOptional(),
                                    queryParamsStr: z.string().exactOptional(),
                                    areControlsDisplayed: z.boolean().exactOptional(),
                                    isAutoplayEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('embed'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    height: z.any().exactOptional(),
                                    waitForEvent: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        name: z.string().exactOptional(),
                                        saveDataInVariableId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              AudioSchema,
                            ]),
                            z.union([
                              TextInputSchema,
                              EmailInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('number input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    labels: z
                                      .object({
                                        placeholder: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    min: z.any().exactOptional(),
                                    max: z.any().exactOptional(),
                                    step: z.any().exactOptional(),
                                    locale: z
                                      .string()
                                      .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                      .exactOptional(),
                                    style: z
                                      .enum(['decimal', 'currency', 'percent', 'unit'])
                                      .exactOptional(),
                                    currency: z.string().exactOptional(),
                                    unit: z
                                      .enum([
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
                                      ])
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              UrlInputSchema,
                              PhoneNumberInputSchema,
                              DateInputSchema,
                              TimeInputSchema,
                              PaymentInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('rating input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    buttonType: z
                                      .union([z.literal('Icons'), z.literal('Numbers')])
                                      .exactOptional(),
                                    length: z.number().exactOptional(),
                                    startsAt: z.any().exactOptional(),
                                    labels: z
                                      .object({
                                        left: z.string().exactOptional(),
                                        right: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    customIcon: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        svg: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              CardsSchema,
                              ChoiceInputSchema,
                              FileInputSchema,
                              PictureChoiceInputSchema,
                            ]),
                            z.union([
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
                            z.union([
                              ChatwootSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('Google Analytics'),
                                options: z
                                  .object({
                                    trackingId: z.string().exactOptional(),
                                    category: z.string().exactOptional(),
                                    action: z.string().exactOptional(),
                                    label: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                    sendTo: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('OpenAI'),
                                options: z
                                  .union([
                                    z.object({
                                      task: z.any().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    z.object({
                                      task: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      advancedSettings: z
                                        .object({ temperature: z.any().exactOptional() })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    CreateImageSchema,
                                    CreateSpeechSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              EmailSchema,
                              PixelSchema,
                              GoogleSheetsSchema,
                              MakeComSchema,
                              PabblySchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z
                                  .literal('Webhook')
                                  .meta({ description: 'Legacy name for HTTP Request block' }),
                                options: z
                                  .object({
                                    variablesForTest: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          value: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    responseVariableMapping: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          bodyPath: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    isCustomBody: z.boolean().exactOptional(),
                                    isExecutedOnClient: z.boolean().exactOptional(),
                                    webhook: z
                                      .object({
                                        queryParams: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        headers: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        method: z
                                          .enum([
                                            'POST',
                                            'GET',
                                            'PUT',
                                            'DELETE',
                                            'PATCH',
                                            'HEAD',
                                            'CONNECT',
                                            'OPTIONS',
                                            'TRACE',
                                          ])
                                          .exactOptional(),
                                        url: z.string().exactOptional(),
                                        body: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    timeout: z.number().min(1).max(120).exactOptional(),
                                    proxyCredentialsId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ZapierSchema,
                            ]),
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('openai'),
                                options: z
                                  .union([
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    AskAssistantSchema,
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Ask Model'),
                                      model: z.string().exactOptional(),
                                      message: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      responseIdVariableId: z.string().exactOptional(),
                                      fileSearchVectorStoreIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      fileSearchMaxNumResults: z.any().exactOptional(),
                                      fileSearchScoreThreshold: z.any().exactOptional(),
                                      webSearchEnabled: z.boolean().exactOptional(),
                                      codeInterpreterEnabled: z.boolean().exactOptional(),
                                      functions: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create speech'),
                                      model: z.string().exactOptional(),
                                      input: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      voice: z
                                        .enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])
                                        .exactOptional(),
                                      saveUrlInVariableId: z.string().exactOptional(),
                                    }),
                                    CreateTranscriptionSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              CalComSchema,
                              ChatNodeSchema,
                              QrCodeSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('dify-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      query: z.string().exactOptional(),
                                      conversationVariableId: z.string().exactOptional(),
                                      user: z.string().exactOptional(),
                                      inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      responseMapping: z.any().exactOptional(),
                                    }),
                                    QueryKnowledgeBaseSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('mistral'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ElevenlabsSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('anthropic'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      systemMessage: z.string().exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      maxTokens: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('together-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('open-router'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              NocodbSchema,
                              SegmentSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('groq'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ZendeskSchema,
                              PosthogSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('perplexity'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('deepseek'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('blink'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    GetUsersSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Send Feed Event'),
                                      categoryId: z.string().exactOptional(),
                                      ribbonColor: z.string().exactOptional(),
                                      sections: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      allowComments: z.boolean().exactOptional(),
                                      allowReactions: z.boolean().exactOptional(),
                                      userIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      groupIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      pushNotification: z
                                        .object({
                                          title: z.any().exactOptional(),
                                          text: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    SendChatMessageSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Redirect'),
                                      url: z.string().exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              GmailSchema,
                            ]),
                          ]),
                        ),
                      }),
                    ),
                    edges: z.array(
                      z.object({
                        id: z.string(),
                        from: z.union([
                          z.object({
                            blockId: z.string(),
                            itemId: z.string().exactOptional(),
                            pathId: z.string().exactOptional(),
                          }),
                          z.object({ eventId: z.string() }),
                        ]),
                        to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                      }),
                    ),
                    variables: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        isSessionVariable: z.boolean().exactOptional(),
                        value: z
                          .union([
                            z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                            z.null(),
                          ])
                          .exactOptional(),
                      }),
                    ),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    selectedThemeTemplateId: z.union([z.string(), z.null()]),
                    settings: z.object({
                      general: z
                        .object({
                          isBrandingEnabled: z.boolean().exactOptional(),
                          isTypingEmulationEnabled: z.boolean().exactOptional(),
                          isInputPrefillEnabled: z.boolean().exactOptional(),
                          isHideQueryParamsEnabled: z.boolean().exactOptional(),
                          isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                          rememberUser: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              storage: z.enum(['session', 'local']).exactOptional(),
                            })
                            .exactOptional(),
                          systemMessages: z
                            .object({
                              invalidMessage: z.string().exactOptional(),
                              botClosed: z.string().exactOptional(),
                              networkErrorTitle: z.string().exactOptional(),
                              networkErrorMessage: z.string().exactOptional(),
                              popupBlockedTitle: z.string().exactOptional(),
                              popupBlockedDescription: z.string().exactOptional(),
                              popupBlockedButtonLabel: z.string().exactOptional(),
                              fileUploadError: z.string().exactOptional(),
                              fileUploadSizeError: z.string().exactOptional(),
                              whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      typingEmulation: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          speed: z.number().exactOptional(),
                          maxDelay: z.number().exactOptional(),
                          delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                          isDisabledOnFirstMessage: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      metadata: z
                        .object({
                          title: z.string().exactOptional(),
                          description: z.string().exactOptional(),
                          imageUrl: z.string().exactOptional(),
                          favIconUrl: z.string().exactOptional(),
                          customHeadCode: z.string().exactOptional(),
                          googleTagManagerId: z.string().exactOptional(),
                          allowIndexing: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      whatsApp: z.any().exactOptional(),
                      publicShare: z
                        .object({ isEnabled: z.boolean().exactOptional() })
                        .exactOptional(),
                      security: z
                        .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                        .exactOptional(),
                    }),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    icon: z.union([z.string(), z.null()]),
                    folderId: z.union([z.string(), z.null()]),
                    publicId: z.union([z.string(), z.null()]),
                    customDomain: z.union([z.string(), z.null()]),
                    workspaceId: z.string().min(1),
                    resultsTablePreferences: z.union([
                      z.object({
                        columnsOrder: z.array(z.string()),
                        columnsVisibility: z.record(z.string(), z.boolean()),
                        columnsWidth: z.record(z.string(), z.number()),
                      }),
                      z.null(),
                    ]),
                    isArchived: z.boolean(),
                    isClosed: z.boolean(),
                    whatsAppCredentialsId: z.union([z.string(), z.null()]),
                    riskLevel: z.union([z.number(), z.null()]),
                    spaceId: z.union([z.string(), z.null()]),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      z.object({
        workspaceId: z.string(),
        typebot: z.object({
          name: z.string().exactOptional(),
          icon: z.union([z.string(), z.null()]).exactOptional(),
          selectedThemeTemplateId: z.union([z.string(), z.null()]).exactOptional(),
          groups: z
            .array(
              z.object({
                id: z.string(),
                title: z.string(),
                graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                blocks: z.array(
                  z.union([
                    StartSchema,
                    z.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                    z.union([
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
                    z.union([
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
                    z.union([
                      ChatwootSchema,
                      GoogleAnalyticsSchema,
                      OpenaiSchema,
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      z.object({
                        id: z.string(),
                        outgoingEdgeId: z.string().exactOptional(),
                        type: z
                          .literal('Webhook')
                          .meta({ description: 'Legacy name for HTTP Request block' }),
                        options: z
                          .object({
                            variablesForTest: z
                              .array(
                                z.object({
                                  id: z.any().exactOptional(),
                                  variableId: z.any().exactOptional(),
                                  value: z.any().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            responseVariableMapping: z
                              .array(
                                z.object({
                                  id: z.any().exactOptional(),
                                  variableId: z.any().exactOptional(),
                                  bodyPath: z.any().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            isCustomBody: z.boolean().exactOptional(),
                            isExecutedOnClient: z.boolean().exactOptional(),
                            webhook: z
                              .object({
                                queryParams: z.array(z.any()).exactOptional(),
                                headers: z.array(z.any()).exactOptional(),
                                method: z
                                  .enum([
                                    'POST',
                                    'GET',
                                    'PUT',
                                    'DELETE',
                                    'PATCH',
                                    'HEAD',
                                    'CONNECT',
                                    'OPTIONS',
                                    'TRACE',
                                  ])
                                  .exactOptional(),
                                url: z.string().exactOptional(),
                                body: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            timeout: z.number().min(1).max(120).exactOptional(),
                            proxyCredentialsId: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      }),
                      ZapierSchema,
                    ]),
                    z.union([
                      z.object({
                        id: z.string(),
                        outgoingEdgeId: z.string().exactOptional(),
                        type: z.literal('openai'),
                        options: z
                          .union([
                            z.object({
                              baseUrl: z.string().exactOptional(),
                              apiVersion: z.string().exactOptional(),
                              credentialsId: z.string().exactOptional(),
                              action: z.any().exactOptional(),
                            }),
                            z.object({
                              baseUrl: z.string().exactOptional(),
                              apiVersion: z.string().exactOptional(),
                              credentialsId: z.string().exactOptional(),
                              action: z.literal('Create chat completion'),
                              model: z.string().exactOptional(),
                              messages: z.array(z.any()).exactOptional(),
                              tools: z.array(z.any()).exactOptional(),
                              temperature: z.union([z.any(), z.any()]).exactOptional(),
                              responseMapping: z.array(z.any()).exactOptional(),
                            }),
                            AskAssistantSchema,
                            AskModelSchema,
                            GenerateVariablesSchema,
                            z.object({
                              baseUrl: z.string().exactOptional(),
                              apiVersion: z.string().exactOptional(),
                              credentialsId: z.string().exactOptional(),
                              action: z.literal('Create speech'),
                              model: z.string().exactOptional(),
                              input: z.string().exactOptional(),
                              instructions: z.string().exactOptional(),
                              voice: z
                                .enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])
                                .exactOptional(),
                              saveUrlInVariableId: z.string().exactOptional(),
                            }),
                            CreateTranscriptionSchema,
                          ])
                          .exactOptional(),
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
            )
            .exactOptional(),
          events: z
            .tuple([
              z.object({
                id: z.string(),
                outgoingEdgeId: z.string().exactOptional(),
                graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                type: z.literal('start'),
              }),
            ])
            .exactOptional(),
          theme: z
            .object({
              general: z
                .object({
                  font: z
                    .union([
                      z.string(),
                      z.union([
                        GoogleSchema,
                        z.object({
                          type: z.literal('Custom'),
                          family: z.string().exactOptional(),
                          css: z.string().exactOptional(),
                          url: z
                            .string()
                            .meta({ description: 'Deprecated, use `css` instead' })
                            .exactOptional(),
                        }),
                      ]),
                    ])
                    .exactOptional(),
                  background: z
                    .object({
                      type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                      content: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  progressBar: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      color: z.string().exactOptional(),
                      backgroundColor: z.string().exactOptional(),
                      placement: z.enum(['Top', 'Bottom']).exactOptional(),
                      thickness: z.number().exactOptional(),
                      position: z.enum(['fixed', 'absolute']).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              chat: z
                .object({
                  container: z
                    .object({
                      maxWidth: z.string().exactOptional(),
                      maxHeight: z.string().exactOptional(),
                      backgroundColor: z.string().exactOptional(),
                      color: z.string().exactOptional(),
                      blur: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                      shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                      border: z
                        .object({
                          thickness: z.number().exactOptional(),
                          color: z.string().exactOptional(),
                          roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                          customRoundeness: z.number().exactOptional(),
                          opacity: z.number().min(0).max(1).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  hostAvatar: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      url: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  guestAvatar: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      url: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  hostBubbles: z
                    .object({
                      backgroundColor: z.string().exactOptional(),
                      color: z.string().exactOptional(),
                      blur: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                      shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                      border: z
                        .object({
                          thickness: z.number().exactOptional(),
                          color: z.string().exactOptional(),
                          roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                          customRoundeness: z.number().exactOptional(),
                          opacity: z.number().min(0).max(1).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  guestBubbles: z
                    .object({
                      backgroundColor: z.string().exactOptional(),
                      color: z.string().exactOptional(),
                      blur: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                      shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                      border: z
                        .object({
                          thickness: z.number().exactOptional(),
                          color: z.string().exactOptional(),
                          roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                          customRoundeness: z.number().exactOptional(),
                          opacity: z.number().min(0).max(1).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  buttons: z
                    .object({
                      backgroundColor: z.string().exactOptional(),
                      color: z.string().exactOptional(),
                      blur: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                      shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                      border: z
                        .object({
                          thickness: z.number().exactOptional(),
                          color: z.string().exactOptional(),
                          roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                          customRoundeness: z.number().exactOptional(),
                          opacity: z.number().min(0).max(1).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  inputs: z
                    .object({
                      backgroundColor: z.string().exactOptional(),
                      color: z.string().exactOptional(),
                      blur: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                      shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                      border: z
                        .object({
                          thickness: z.number().exactOptional(),
                          color: z.string().exactOptional(),
                          roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                          customRoundeness: z.number().exactOptional(),
                          opacity: z.number().min(0).max(1).exactOptional(),
                        })
                        .exactOptional(),
                      placeholderColor: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  roundness: z
                    .enum(['none', 'medium', 'large'])
                    .meta({ description: 'Deprecated, use `container.border.roundeness` instead' })
                    .exactOptional(),
                  buttonsInput: z
                    .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              customCss: z.string().exactOptional(),
            })
            .exactOptional(),
          settings: z
            .object({
              general: z
                .object({
                  isBrandingEnabled: z.boolean().exactOptional(),
                  isTypingEmulationEnabled: z.boolean().exactOptional(),
                  isInputPrefillEnabled: z.boolean().exactOptional(),
                  isHideQueryParamsEnabled: z.boolean().exactOptional(),
                  isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                  rememberUser: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      storage: z.enum(['session', 'local']).exactOptional(),
                    })
                    .exactOptional(),
                  systemMessages: z
                    .object({
                      invalidMessage: z.string().exactOptional(),
                      botClosed: z.string().exactOptional(),
                      networkErrorTitle: z.string().exactOptional(),
                      networkErrorMessage: z.string().exactOptional(),
                      popupBlockedTitle: z.string().exactOptional(),
                      popupBlockedDescription: z.string().exactOptional(),
                      popupBlockedButtonLabel: z.string().exactOptional(),
                      fileUploadError: z.string().exactOptional(),
                      fileUploadSizeError: z.string().exactOptional(),
                      whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              typingEmulation: z
                .object({
                  enabled: z.boolean().exactOptional(),
                  speed: z.number().exactOptional(),
                  maxDelay: z.number().exactOptional(),
                  delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                  isDisabledOnFirstMessage: z.boolean().exactOptional(),
                })
                .exactOptional(),
              metadata: z
                .object({
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  imageUrl: z.string().exactOptional(),
                  favIconUrl: z.string().exactOptional(),
                  customHeadCode: z.string().exactOptional(),
                  googleTagManagerId: z.string().exactOptional(),
                  allowIndexing: z.boolean().exactOptional(),
                })
                .exactOptional(),
              whatsApp: z
                .object({
                  isEnabled: z.boolean().exactOptional(),
                  startCondition: z
                    .object({
                      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      comparisons: z.array(
                        z.object({
                          id: z.string(),
                          comparisonOperator: z
                            .enum([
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
                            ])
                            .exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      ),
                    })
                    .exactOptional(),
                  sessionExpiryTimeout: z
                    .number()
                    .min(0.01)
                    .max(48)
                    .meta({ description: 'Expiration delay in hours after latest interaction' })
                    .exactOptional(),
                  errorAndMarketingStatusWebhookForwardUrl: z.url().exactOptional(),
                  isWebhookForwardingEnabled: z.boolean().exactOptional(),
                  webhookForwardingEventTypes: z
                    .array(z.enum(['all', 'errorStatuses', 'marketingStatuses']))
                    .exactOptional(),
                })
                .exactOptional(),
              publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
              security: z
                .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
          folderId: z.union([z.string(), z.null()]).exactOptional(),
          variables: z
            .array(
              z.object({
                id: z.string(),
                name: z.string(),
                isSessionVariable: z.boolean().exactOptional(),
                value: z
                  .union([
                    z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                    z.null(),
                  ])
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          edges: z
            .array(
              z.object({
                id: z.string(),
                from: z.union([
                  z.object({
                    blockId: z.string(),
                    itemId: z.string().exactOptional(),
                    pathId: z.string().exactOptional(),
                  }),
                  z.object({ eventId: z.string() }),
                ]),
                to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
              }),
            )
            .exactOptional(),
          resultsTablePreferences: z
            .union([
              z.object({
                columnsOrder: z.array(z.string()),
                columnsVisibility: z.record(z.string(), z.boolean()),
                columnsWidth: z.record(z.string(), z.number()),
              }),
              z.null(),
            ])
            .exactOptional(),
          publicId: z.union([z.string(), z.null()]).exactOptional(),
          customDomain: z.union([z.string(), z.null()]).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId',
    describeRoute({
      operationId: 'typebot-getTypebot',
      summary: 'Get a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebot: z.union([
                    z.object({
                      version: z.enum(['6', '6.1']),
                      id: z.string(),
                      name: z.string(),
                      events: z.tuple([
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                          type: z.literal('start'),
                        }),
                      ]),
                      groups: z.array(
                        z.object({
                          id: z.string(),
                          title: z.string(),
                          graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                          blocks: z.array(
                            z.union([
                              StartSchema,
                              z.union([
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('text'),
                                  content: z
                                    .object({
                                      html: z.string().exactOptional(),
                                      richText: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      plainText: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                ImageSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('video'),
                                  content: z
                                    .object({
                                      url: z.string().exactOptional(),
                                      id: z.string().exactOptional(),
                                      type: z
                                        .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                        .exactOptional(),
                                      height: z.any().exactOptional(),
                                      aspectRatio: z.string().exactOptional(),
                                      maxWidth: z.string().exactOptional(),
                                      queryParamsStr: z.string().exactOptional(),
                                      areControlsDisplayed: z.boolean().exactOptional(),
                                      isAutoplayEnabled: z.boolean().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('embed'),
                                  content: z
                                    .object({
                                      url: z.string().exactOptional(),
                                      height: z.any().exactOptional(),
                                      waitForEvent: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          name: z.any().exactOptional(),
                                          saveDataInVariableId: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                AudioSchema,
                              ]),
                              z.union([
                                TextInputSchema,
                                EmailInputSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('number input'),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      labels: z
                                        .object({
                                          placeholder: z.any().exactOptional(),
                                          button: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      min: z.any().exactOptional(),
                                      max: z.any().exactOptional(),
                                      step: z.any().exactOptional(),
                                      locale: z
                                        .string()
                                        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                        .exactOptional(),
                                      style: z
                                        .enum(['decimal', 'currency', 'percent', 'unit'])
                                        .exactOptional(),
                                      currency: z.string().exactOptional(),
                                      unit: z
                                        .enum([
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
                                        ])
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                UrlInputSchema,
                                PhoneNumberInputSchema,
                                DateInputSchema,
                                TimeInputSchema,
                                PaymentInputSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('rating input'),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      buttonType: z.union([z.any(), z.any()]).exactOptional(),
                                      length: z.number().exactOptional(),
                                      startsAt: z.any().exactOptional(),
                                      labels: z
                                        .object({
                                          left: z.any().exactOptional(),
                                          right: z.any().exactOptional(),
                                          button: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      customIcon: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          svg: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                CardsSchema,
                                ChoiceInputSchema,
                                FileInputSchema,
                                PictureChoiceInputSchema,
                              ]),
                              z.union([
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
                              z.union([
                                ChatwootSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Google Analytics'),
                                  options: z
                                    .object({
                                      trackingId: z.string().exactOptional(),
                                      category: z.string().exactOptional(),
                                      action: z.string().exactOptional(),
                                      label: z.string().exactOptional(),
                                      value: z.any().exactOptional(),
                                      sendTo: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('OpenAI'),
                                  options: z
                                    .union([
                                      z.object({
                                        task: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        task: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        advancedSettings: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                      }),
                                      CreateImageSchema,
                                      CreateSpeechSchema,
                                    ])
                                    .exactOptional(),
                                }),
                                EmailSchema,
                                PixelSchema,
                                GoogleSheetsSchema,
                                MakeComSchema,
                                PabblySchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z
                                    .literal('Webhook')
                                    .meta({ description: 'Legacy name for HTTP Request block' }),
                                  options: z
                                    .object({
                                      variablesForTest: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      responseVariableMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      isCustomBody: z.boolean().exactOptional(),
                                      isExecutedOnClient: z.boolean().exactOptional(),
                                      webhook: z
                                        .object({
                                          queryParams: z.any().exactOptional(),
                                          headers: z.any().exactOptional(),
                                          method: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                          body: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      timeout: z.number().min(1).max(120).exactOptional(),
                                      proxyCredentialsId: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                ZapierSchema,
                              ]),
                              z.union([
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('openai'),
                                  options: z
                                    .union([
                                      z.object({
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      AskAssistantSchema,
                                      z.object({
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        message: z.any().exactOptional(),
                                        instructions: z.any().exactOptional(),
                                        responseIdVariableId: z.any().exactOptional(),
                                        fileSearchVectorStoreIds: z.any().exactOptional(),
                                        fileSearchMaxNumResults: z.any().exactOptional(),
                                        fileSearchScoreThreshold: z.any().exactOptional(),
                                        webSearchEnabled: z.any().exactOptional(),
                                        codeInterpreterEnabled: z.any().exactOptional(),
                                        functions: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        prompt: z.any().exactOptional(),
                                        variablesToExtract: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        input: z.any().exactOptional(),
                                        instructions: z.any().exactOptional(),
                                        voice: z.any().exactOptional(),
                                        saveUrlInVariableId: z.any().exactOptional(),
                                      }),
                                      CreateTranscriptionSchema,
                                    ])
                                    .exactOptional(),
                                }),
                                CalComSchema,
                                ChatNodeSchema,
                                QrCodeSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('dify-ai'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        query: z.any().exactOptional(),
                                        conversationVariableId: z.any().exactOptional(),
                                        user: z.any().exactOptional(),
                                        inputs: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      QueryKnowledgeBaseSchema,
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('mistral'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        prompt: z.any().exactOptional(),
                                        variablesToExtract: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                ElevenlabsSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('anthropic'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        systemMessage: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        maxTokens: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        prompt: z.any().exactOptional(),
                                        variablesToExtract: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('together-ai'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('open-router'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                NocodbSchema,
                                SegmentSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('groq'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                ZendeskSchema,
                                PosthogSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('perplexity'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('deepseek'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        tools: z.any().exactOptional(),
                                        temperature: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('blink'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                      GetUsersSchema,
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        categoryId: z.any().exactOptional(),
                                        ribbonColor: z.any().exactOptional(),
                                        sections: z.any().exactOptional(),
                                        allowComments: z.any().exactOptional(),
                                        allowReactions: z.any().exactOptional(),
                                        userIds: z.any().exactOptional(),
                                        groupIds: z.any().exactOptional(),
                                        pushNotification: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                      }),
                                      SendChatMessageSchema,
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        url: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                GmailSchema,
                              ]),
                            ]),
                          ),
                        }),
                      ),
                      edges: z.array(
                        z.object({
                          id: z.string(),
                          from: z.union([
                            z.object({
                              blockId: z.string(),
                              itemId: z.string().exactOptional(),
                              pathId: z.string().exactOptional(),
                            }),
                            z.object({ eventId: z.string() }),
                          ]),
                          to: z.object({
                            groupId: z.string(),
                            blockId: z.string().exactOptional(),
                          }),
                        }),
                      ),
                      variables: z.array(
                        z.object({
                          id: z.string(),
                          name: z.string(),
                          isSessionVariable: z.boolean().exactOptional(),
                          value: z
                            .union([
                              z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                              z.null(),
                            ])
                            .exactOptional(),
                        }),
                      ),
                      theme: z.object({
                        general: z
                          .object({
                            font: z
                              .union([
                                z.string(),
                                z.union([
                                  GoogleSchema,
                                  z.object({
                                    type: z.literal('Custom'),
                                    family: z.string().exactOptional(),
                                    css: z.string().exactOptional(),
                                    url: z
                                      .string()
                                      .meta({ description: 'Deprecated, use `css` instead' })
                                      .exactOptional(),
                                  }),
                                ]),
                              ])
                              .exactOptional(),
                            background: z
                              .object({
                                type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                                content: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            progressBar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                color: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                placement: z.enum(['Top', 'Bottom']).exactOptional(),
                                thickness: z.number().exactOptional(),
                                position: z.enum(['fixed', 'absolute']).exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        chat: z
                          .object({
                            container: z
                              .object({
                                maxWidth: z.string().exactOptional(),
                                maxHeight: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            hostAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            guestAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            hostBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            guestBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            buttons: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            inputs: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                                placeholderColor: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            roundness: z
                              .enum(['none', 'medium', 'large'])
                              .meta({
                                description:
                                  'Deprecated, use `container.border.roundeness` instead',
                              })
                              .exactOptional(),
                            buttonsInput: z
                              .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        customCss: z.string().exactOptional(),
                      }),
                      selectedThemeTemplateId: z.union([z.string(), z.null()]),
                      settings: z.object({
                        general: z
                          .object({
                            isBrandingEnabled: z.boolean().exactOptional(),
                            isTypingEmulationEnabled: z.boolean().exactOptional(),
                            isInputPrefillEnabled: z.boolean().exactOptional(),
                            isHideQueryParamsEnabled: z.boolean().exactOptional(),
                            isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                            rememberUser: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                storage: z.enum(['session', 'local']).exactOptional(),
                              })
                              .exactOptional(),
                            systemMessages: z
                              .object({
                                invalidMessage: z.string().exactOptional(),
                                botClosed: z.string().exactOptional(),
                                networkErrorTitle: z.string().exactOptional(),
                                networkErrorMessage: z.string().exactOptional(),
                                popupBlockedTitle: z.string().exactOptional(),
                                popupBlockedDescription: z.string().exactOptional(),
                                popupBlockedButtonLabel: z.string().exactOptional(),
                                fileUploadError: z.string().exactOptional(),
                                fileUploadSizeError: z.string().exactOptional(),
                                whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        typingEmulation: z
                          .object({
                            enabled: z.boolean().exactOptional(),
                            speed: z.number().exactOptional(),
                            maxDelay: z.number().exactOptional(),
                            delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                            isDisabledOnFirstMessage: z.boolean().exactOptional(),
                          })
                          .exactOptional(),
                        metadata: z
                          .object({
                            title: z.string().exactOptional(),
                            description: z.string().exactOptional(),
                            imageUrl: z.string().exactOptional(),
                            favIconUrl: z.string().exactOptional(),
                            customHeadCode: z.string().exactOptional(),
                            googleTagManagerId: z.string().exactOptional(),
                            allowIndexing: z.boolean().exactOptional(),
                          })
                          .exactOptional(),
                        whatsApp: z.any().exactOptional(),
                        publicShare: z
                          .object({ isEnabled: z.boolean().exactOptional() })
                          .exactOptional(),
                        security: z
                          .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                          .exactOptional(),
                      }),
                      createdAt: z.iso.datetime({ offset: true }),
                      updatedAt: z.iso.datetime({ offset: true }),
                      icon: z.union([z.string(), z.null()]),
                      folderId: z.union([z.string(), z.null()]),
                      publicId: z.union([z.string(), z.null()]),
                      customDomain: z.union([z.string(), z.null()]),
                      workspaceId: z.string().min(1),
                      resultsTablePreferences: z.union([
                        z.object({
                          columnsOrder: z.array(z.string()),
                          columnsVisibility: z.record(z.string(), z.boolean()),
                          columnsWidth: z.record(z.string(), z.number()),
                        }),
                        z.null(),
                      ]),
                      isArchived: z.boolean(),
                      isClosed: z.boolean(),
                      whatsAppCredentialsId: z.union([z.string(), z.null()]),
                      riskLevel: z.union([z.number(), z.null()]),
                      spaceId: z.union([z.string(), z.null()]),
                    }),
                    z.object({
                      version: z.enum(['3', '4', '5']),
                      id: z.string(),
                      name: z.string(),
                      events: z.null(),
                      groups: z.array(
                        z.object({
                          id: z.string(),
                          title: z.string(),
                          graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                          blocks: z.array(
                            z.union([
                              StartSchema,
                              z.union([
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('text'),
                                  content: z
                                    .object({
                                      html: z.string().exactOptional(),
                                      richText: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      plainText: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                ImageSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('video'),
                                  content: z
                                    .object({
                                      url: z.string().exactOptional(),
                                      id: z.string().exactOptional(),
                                      type: z
                                        .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                        .exactOptional(),
                                      height: z.any().exactOptional(),
                                      aspectRatio: z.string().exactOptional(),
                                      maxWidth: z.string().exactOptional(),
                                      queryParamsStr: z.string().exactOptional(),
                                      areControlsDisplayed: z.boolean().exactOptional(),
                                      isAutoplayEnabled: z.boolean().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('embed'),
                                  content: z
                                    .object({
                                      url: z.string().exactOptional(),
                                      height: z.any().exactOptional(),
                                      waitForEvent: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          name: z.any().exactOptional(),
                                          saveDataInVariableId: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                AudioSchema,
                              ]),
                              z.union([
                                TextInputSchema,
                                EmailInputSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('number input'),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      labels: z
                                        .object({
                                          placeholder: z.any().exactOptional(),
                                          button: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      min: z.any().exactOptional(),
                                      max: z.any().exactOptional(),
                                      step: z.any().exactOptional(),
                                      locale: z
                                        .string()
                                        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                        .exactOptional(),
                                      style: z
                                        .enum(['decimal', 'currency', 'percent', 'unit'])
                                        .exactOptional(),
                                      currency: z.string().exactOptional(),
                                      unit: z
                                        .enum([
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
                                        ])
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                UrlInputSchema,
                                PhoneNumberInputSchema,
                                DateInputSchema,
                                TimeInputSchema,
                                PaymentInputSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('rating input'),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      buttonType: z.union([z.any(), z.any()]).exactOptional(),
                                      length: z.number().exactOptional(),
                                      startsAt: z.any().exactOptional(),
                                      labels: z
                                        .object({
                                          left: z.any().exactOptional(),
                                          right: z.any().exactOptional(),
                                          button: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      customIcon: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          svg: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                CardsSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('choice input'),
                                  items: z.array(
                                    z.object({
                                      id: z.any().exactOptional(),
                                      blockId: z.any().exactOptional(),
                                      outgoingEdgeId: z.any().exactOptional(),
                                      content: z.any().exactOptional(),
                                      value: z.any().exactOptional(),
                                      displayCondition: z.any().exactOptional(),
                                    }),
                                  ),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      isMultipleChoice: z.boolean().exactOptional(),
                                      buttonLabel: z.string().exactOptional(),
                                      dynamicVariableId: z.string().exactOptional(),
                                      isSearchable: z.boolean().exactOptional(),
                                      searchInputPlaceholder: z.string().exactOptional(),
                                      areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('file input'),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      isRequired: z.boolean().exactOptional(),
                                      isMultipleAllowed: z.boolean().exactOptional(),
                                      labels: z
                                        .object({
                                          placeholder: z.any().exactOptional(),
                                          button: z.any().exactOptional(),
                                          clear: z.any().exactOptional(),
                                          skip: z.any().exactOptional(),
                                          success: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      allowedFileTypes: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          types: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      capture: z.enum(['environment', 'user']).exactOptional(),
                                      sizeLimit: z.number().exactOptional(),
                                      visibility: z
                                        .enum(['Auto', 'Public', 'Private'])
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('picture choice input'),
                                  items: z.array(
                                    z.object({
                                      id: z.any().exactOptional(),
                                      blockId: z.any().exactOptional(),
                                      outgoingEdgeId: z.any().exactOptional(),
                                      pictureSrc: z.any().exactOptional(),
                                      title: z.any().exactOptional(),
                                      description: z.any().exactOptional(),
                                      value: z.any().exactOptional(),
                                      displayCondition: z.any().exactOptional(),
                                    }),
                                  ),
                                  options: z
                                    .object({
                                      variableId: z.string().exactOptional(),
                                      isMultipleChoice: z.boolean().exactOptional(),
                                      isSearchable: z.boolean().exactOptional(),
                                      buttonLabel: z.string().exactOptional(),
                                      searchInputPlaceholder: z.string().exactOptional(),
                                      dynamicItems: z
                                        .object({
                                          isEnabled: z.any().exactOptional(),
                                          titlesVariableId: z.any().exactOptional(),
                                          descriptionsVariableId: z.any().exactOptional(),
                                          pictureSrcsVariableId: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                              ]),
                              z.union([
                                CodeSchema,
                                RedirectSchema,
                                SetVariableSchema,
                                TypebotLinkSchema,
                                WaitSchema,
                                JumpSchema,
                                ReturnSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Condition'),
                                  items: z.array(
                                    z.object({
                                      id: z.any().exactOptional(),
                                      blockId: z.any().exactOptional(),
                                      outgoingEdgeId: z.any().exactOptional(),
                                      content: z.any().exactOptional(),
                                    }),
                                  ),
                                  options: z.any().exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('AB test'),
                                  items: z.tuple([
                                    z.object({
                                      id: z.any().exactOptional(),
                                      blockId: z.any().exactOptional(),
                                      outgoingEdgeId: z.any().exactOptional(),
                                      path: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      id: z.any().exactOptional(),
                                      blockId: z.any().exactOptional(),
                                      outgoingEdgeId: z.any().exactOptional(),
                                      path: z.any().exactOptional(),
                                    }),
                                  ]),
                                  options: z
                                    .object({
                                      aPercent: z.number().min(0).max(100).exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                              ]),
                              z.union([
                                ChatwootSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Google Analytics'),
                                  options: z
                                    .object({
                                      trackingId: z.string().exactOptional(),
                                      category: z.string().exactOptional(),
                                      action: z.string().exactOptional(),
                                      label: z.string().exactOptional(),
                                      value: z.any().exactOptional(),
                                      sendTo: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('OpenAI'),
                                  options: z
                                    .union([
                                      z.object({
                                        task: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        task: z.any().exactOptional(),
                                        model: z.any().exactOptional(),
                                        messages: z.any().exactOptional(),
                                        advancedSettings: z.any().exactOptional(),
                                        responseMapping: z.any().exactOptional(),
                                        credentialsId: z.any().exactOptional(),
                                        baseUrl: z.any().exactOptional(),
                                        apiVersion: z.any().exactOptional(),
                                      }),
                                      CreateImageSchema,
                                      CreateSpeechSchema,
                                    ])
                                    .exactOptional(),
                                }),
                                EmailSchema,
                                PixelSchema,
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Google Sheets'),
                                  options: z
                                    .union([
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        sheetId: z.any().exactOptional(),
                                        spreadsheetId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        referenceCell: z.any().exactOptional(),
                                        filter: z.any().exactOptional(),
                                        cellsToExtract: z.any().exactOptional(),
                                        totalRowsToExtract: z.any().exactOptional(),
                                      }),
                                      InsertARowSchema,
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        sheetId: z.any().exactOptional(),
                                        spreadsheetId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                        cellsToUpsert: z.any().exactOptional(),
                                        referenceCell: z.any().exactOptional(),
                                        filter: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        credentialsId: z.any().exactOptional(),
                                        sheetId: z.any().exactOptional(),
                                        spreadsheetId: z.any().exactOptional(),
                                        action: z.any().exactOptional(),
                                      }),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Make.com'),
                                  options: z
                                    .object({
                                      variablesForTest: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      responseVariableMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      isCustomBody: z.boolean().exactOptional(),
                                      isExecutedOnClient: z.boolean().exactOptional(),
                                      webhook: z
                                        .object({
                                          id: z.any().exactOptional(),
                                          queryParams: z.any().exactOptional(),
                                          headers: z.any().exactOptional(),
                                          method: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                          body: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      timeout: z.number().min(1).max(120).exactOptional(),
                                      proxyCredentialsId: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  webhookId: z.string().exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Pabbly'),
                                  options: z
                                    .object({
                                      variablesForTest: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      responseVariableMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      isCustomBody: z.boolean().exactOptional(),
                                      isExecutedOnClient: z.boolean().exactOptional(),
                                      webhook: z
                                        .object({
                                          id: z.any().exactOptional(),
                                          queryParams: z.any().exactOptional(),
                                          headers: z.any().exactOptional(),
                                          method: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                          body: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      timeout: z.number().min(1).max(120).exactOptional(),
                                      proxyCredentialsId: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  webhookId: z.string().exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z
                                    .literal('Webhook')
                                    .meta({ description: 'Legacy name for HTTP Request block' }),
                                  options: z
                                    .object({
                                      variablesForTest: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      responseVariableMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      isCustomBody: z.boolean().exactOptional(),
                                      isExecutedOnClient: z.boolean().exactOptional(),
                                      webhook: z
                                        .object({
                                          id: z.any().exactOptional(),
                                          queryParams: z.any().exactOptional(),
                                          headers: z.any().exactOptional(),
                                          method: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                          body: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      timeout: z.number().min(1).max(120).exactOptional(),
                                      proxyCredentialsId: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  webhookId: z.string().exactOptional(),
                                }),
                                z.object({
                                  id: z.string(),
                                  outgoingEdgeId: z.string().exactOptional(),
                                  type: z.literal('Zapier'),
                                  options: z
                                    .object({
                                      variablesForTest: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      responseVariableMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      isCustomBody: z.boolean().exactOptional(),
                                      isExecutedOnClient: z.boolean().exactOptional(),
                                      webhook: z
                                        .object({
                                          id: z.any().exactOptional(),
                                          queryParams: z.any().exactOptional(),
                                          headers: z.any().exactOptional(),
                                          method: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                          body: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      timeout: z.number().min(1).max(120).exactOptional(),
                                      proxyCredentialsId: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  webhookId: z.string().exactOptional(),
                                }),
                              ]),
                            ]),
                          ),
                        }),
                      ),
                      edges: z.array(
                        z.object({
                          id: z.string(),
                          from: z.union([
                            z.object({
                              blockId: z.string(),
                              itemId: z.string().exactOptional(),
                              pathId: z.string().exactOptional(),
                            }),
                            z.object({ eventId: z.string() }),
                          ]),
                          to: z.object({
                            groupId: z.string(),
                            blockId: z.string().exactOptional(),
                          }),
                        }),
                      ),
                      variables: z.array(
                        z.object({
                          id: z.string(),
                          name: z.string(),
                          isSessionVariable: z.boolean().exactOptional(),
                          value: z
                            .union([
                              z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                              z.null(),
                            ])
                            .exactOptional(),
                        }),
                      ),
                      theme: z.object({
                        general: z
                          .object({
                            font: z
                              .union([
                                z.string(),
                                z.union([
                                  GoogleSchema,
                                  z.object({
                                    type: z.literal('Custom'),
                                    family: z.string().exactOptional(),
                                    css: z.string().exactOptional(),
                                    url: z
                                      .string()
                                      .meta({ description: 'Deprecated, use `css` instead' })
                                      .exactOptional(),
                                  }),
                                ]),
                              ])
                              .exactOptional(),
                            background: z
                              .object({
                                type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                                content: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            progressBar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                color: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                placement: z.enum(['Top', 'Bottom']).exactOptional(),
                                thickness: z.number().exactOptional(),
                                position: z.enum(['fixed', 'absolute']).exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        chat: z
                          .object({
                            container: z
                              .object({
                                maxWidth: z.string().exactOptional(),
                                maxHeight: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            hostAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            guestAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            hostBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            guestBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            buttons: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            inputs: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                                placeholderColor: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            roundness: z
                              .enum(['none', 'medium', 'large'])
                              .meta({
                                description:
                                  'Deprecated, use `container.border.roundeness` instead',
                              })
                              .exactOptional(),
                            buttonsInput: z
                              .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        customCss: z.string().exactOptional(),
                      }),
                      selectedThemeTemplateId: z.union([z.string(), z.null()]),
                      settings: z.object({
                        general: z
                          .object({
                            isBrandingEnabled: z.boolean().exactOptional(),
                            isTypingEmulationEnabled: z.boolean().exactOptional(),
                            isInputPrefillEnabled: z.boolean().exactOptional(),
                            isHideQueryParamsEnabled: z.boolean().exactOptional(),
                            isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                            rememberUser: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                storage: z.enum(['session', 'local']).exactOptional(),
                              })
                              .exactOptional(),
                            systemMessages: z
                              .object({
                                invalidMessage: z.string().exactOptional(),
                                botClosed: z.string().exactOptional(),
                                networkErrorTitle: z.string().exactOptional(),
                                networkErrorMessage: z.string().exactOptional(),
                                popupBlockedTitle: z.string().exactOptional(),
                                popupBlockedDescription: z.string().exactOptional(),
                                popupBlockedButtonLabel: z.string().exactOptional(),
                                fileUploadError: z.string().exactOptional(),
                                fileUploadSizeError: z.string().exactOptional(),
                                whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        typingEmulation: z
                          .object({
                            enabled: z.boolean().exactOptional(),
                            speed: z.number().exactOptional(),
                            maxDelay: z.number().exactOptional(),
                            delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                            isDisabledOnFirstMessage: z.boolean().exactOptional(),
                          })
                          .exactOptional(),
                        metadata: z
                          .object({
                            title: z.string().exactOptional(),
                            description: z.string().exactOptional(),
                            imageUrl: z.string().exactOptional(),
                            favIconUrl: z.string().exactOptional(),
                            customHeadCode: z.string().exactOptional(),
                            googleTagManagerId: z.string().exactOptional(),
                            allowIndexing: z.boolean().exactOptional(),
                          })
                          .exactOptional(),
                        whatsApp: z.any().exactOptional(),
                        publicShare: z
                          .object({ isEnabled: z.boolean().exactOptional() })
                          .exactOptional(),
                        security: z
                          .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                          .exactOptional(),
                      }),
                      createdAt: z.iso.datetime({ offset: true }),
                      updatedAt: z.iso.datetime({ offset: true }),
                      icon: z.union([z.string(), z.null()]),
                      folderId: z.union([z.string(), z.null()]),
                      publicId: z.union([z.string(), z.null()]),
                      customDomain: z.union([z.string(), z.null()]),
                      workspaceId: z.string().min(1),
                      resultsTablePreferences: z.union([
                        z.object({
                          columnsOrder: z.array(z.string()),
                          columnsVisibility: z.record(z.string(), z.boolean()),
                          columnsWidth: z.record(z.string(), z.number()),
                        }),
                        z.null(),
                      ]),
                      isArchived: z.boolean(),
                      isClosed: z.boolean(),
                      whatsAppCredentialsId: z.union([z.string(), z.null()]),
                      riskLevel: z.union([z.number(), z.null()]),
                      spaceId: z.union([z.string(), z.null()]),
                    }),
                  ]),
                  currentUserMode: z.enum(['guest', 'read', 'write']),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        migrateToLatestVersion: z
          .stringbool()
          .default(false)
          .meta({
            description: 'If enabled, the typebot will be converted to the latest schema version',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId',
    describeRoute({
      operationId: 'typebot-deleteTypebot',
      summary: 'Delete a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.object({ message: z.literal('success') })) },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/typebots/:typebotId',
    describeRoute({
      operationId: 'typebot-updateTypebot',
      summary: 'Update a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebot: z.object({
                    version: z.enum(['6', '6.1']),
                    id: z.string(),
                    name: z.string(),
                    events: z.tuple([
                      z.object({
                        id: z.string(),
                        outgoingEdgeId: z.string().exactOptional(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        type: z.literal('start'),
                      }),
                    ]),
                    groups: z.array(
                      z.object({
                        id: z.string(),
                        title: z.string(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        blocks: z.array(
                          z.union([
                            StartSchema,
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('text'),
                                content: z
                                  .object({
                                    html: z.string().exactOptional(),
                                    richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                    plainText: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ImageSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('video'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    id: z.string().exactOptional(),
                                    type: z
                                      .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                      .exactOptional(),
                                    height: z.any().exactOptional(),
                                    aspectRatio: z.string().exactOptional(),
                                    maxWidth: z.string().exactOptional(),
                                    queryParamsStr: z.string().exactOptional(),
                                    areControlsDisplayed: z.boolean().exactOptional(),
                                    isAutoplayEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('embed'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    height: z.any().exactOptional(),
                                    waitForEvent: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        name: z.string().exactOptional(),
                                        saveDataInVariableId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              AudioSchema,
                            ]),
                            z.union([
                              TextInputSchema,
                              EmailInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('number input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    labels: z
                                      .object({
                                        placeholder: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    min: z.any().exactOptional(),
                                    max: z.any().exactOptional(),
                                    step: z.any().exactOptional(),
                                    locale: z
                                      .string()
                                      .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                      .exactOptional(),
                                    style: z
                                      .enum(['decimal', 'currency', 'percent', 'unit'])
                                      .exactOptional(),
                                    currency: z.string().exactOptional(),
                                    unit: z
                                      .enum([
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
                                      ])
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              UrlInputSchema,
                              PhoneNumberInputSchema,
                              DateInputSchema,
                              TimeInputSchema,
                              PaymentInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('rating input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    buttonType: z
                                      .union([z.literal('Icons'), z.literal('Numbers')])
                                      .exactOptional(),
                                    length: z.number().exactOptional(),
                                    startsAt: z.any().exactOptional(),
                                    labels: z
                                      .object({
                                        left: z.string().exactOptional(),
                                        right: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    customIcon: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        svg: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              CardsSchema,
                              ChoiceInputSchema,
                              FileInputSchema,
                              PictureChoiceInputSchema,
                            ]),
                            z.union([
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
                            z.union([
                              ChatwootSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('Google Analytics'),
                                options: z
                                  .object({
                                    trackingId: z.string().exactOptional(),
                                    category: z.string().exactOptional(),
                                    action: z.string().exactOptional(),
                                    label: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                    sendTo: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('OpenAI'),
                                options: z
                                  .union([
                                    z.object({
                                      task: z.any().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    z.object({
                                      task: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      advancedSettings: z
                                        .object({ temperature: z.any().exactOptional() })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    CreateImageSchema,
                                    CreateSpeechSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              EmailSchema,
                              PixelSchema,
                              GoogleSheetsSchema,
                              MakeComSchema,
                              PabblySchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z
                                  .literal('Webhook')
                                  .meta({ description: 'Legacy name for HTTP Request block' }),
                                options: z
                                  .object({
                                    variablesForTest: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          value: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    responseVariableMapping: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          bodyPath: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    isCustomBody: z.boolean().exactOptional(),
                                    isExecutedOnClient: z.boolean().exactOptional(),
                                    webhook: z
                                      .object({
                                        queryParams: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        headers: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        method: z
                                          .enum([
                                            'POST',
                                            'GET',
                                            'PUT',
                                            'DELETE',
                                            'PATCH',
                                            'HEAD',
                                            'CONNECT',
                                            'OPTIONS',
                                            'TRACE',
                                          ])
                                          .exactOptional(),
                                        url: z.string().exactOptional(),
                                        body: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    timeout: z.number().min(1).max(120).exactOptional(),
                                    proxyCredentialsId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ZapierSchema,
                            ]),
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('openai'),
                                options: z
                                  .union([
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    AskAssistantSchema,
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Ask Model'),
                                      model: z.string().exactOptional(),
                                      message: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      responseIdVariableId: z.string().exactOptional(),
                                      fileSearchVectorStoreIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      fileSearchMaxNumResults: z.any().exactOptional(),
                                      fileSearchScoreThreshold: z.any().exactOptional(),
                                      webSearchEnabled: z.boolean().exactOptional(),
                                      codeInterpreterEnabled: z.boolean().exactOptional(),
                                      functions: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create speech'),
                                      model: z.string().exactOptional(),
                                      input: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      voice: z
                                        .enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])
                                        .exactOptional(),
                                      saveUrlInVariableId: z.string().exactOptional(),
                                    }),
                                    CreateTranscriptionSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              CalComSchema,
                              ChatNodeSchema,
                              QrCodeSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('dify-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      query: z.string().exactOptional(),
                                      conversationVariableId: z.string().exactOptional(),
                                      user: z.string().exactOptional(),
                                      inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      responseMapping: z.any().exactOptional(),
                                    }),
                                    QueryKnowledgeBaseSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('mistral'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ElevenlabsSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('anthropic'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      systemMessage: z.string().exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      maxTokens: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('together-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('open-router'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              NocodbSchema,
                              SegmentSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('groq'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ZendeskSchema,
                              PosthogSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('perplexity'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('deepseek'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('blink'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    GetUsersSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Send Feed Event'),
                                      categoryId: z.string().exactOptional(),
                                      ribbonColor: z.string().exactOptional(),
                                      sections: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      allowComments: z.boolean().exactOptional(),
                                      allowReactions: z.boolean().exactOptional(),
                                      userIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      groupIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      pushNotification: z
                                        .object({
                                          title: z.any().exactOptional(),
                                          text: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    SendChatMessageSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Redirect'),
                                      url: z.string().exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              GmailSchema,
                            ]),
                          ]),
                        ),
                      }),
                    ),
                    edges: z.array(
                      z.object({
                        id: z.string(),
                        from: z.union([
                          z.object({
                            blockId: z.string(),
                            itemId: z.string().exactOptional(),
                            pathId: z.string().exactOptional(),
                          }),
                          z.object({ eventId: z.string() }),
                        ]),
                        to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                      }),
                    ),
                    variables: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        isSessionVariable: z.boolean().exactOptional(),
                        value: z
                          .union([
                            z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                            z.null(),
                          ])
                          .exactOptional(),
                      }),
                    ),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    selectedThemeTemplateId: z.union([z.string(), z.null()]),
                    settings: z.object({
                      general: z
                        .object({
                          isBrandingEnabled: z.boolean().exactOptional(),
                          isTypingEmulationEnabled: z.boolean().exactOptional(),
                          isInputPrefillEnabled: z.boolean().exactOptional(),
                          isHideQueryParamsEnabled: z.boolean().exactOptional(),
                          isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                          rememberUser: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              storage: z.enum(['session', 'local']).exactOptional(),
                            })
                            .exactOptional(),
                          systemMessages: z
                            .object({
                              invalidMessage: z.string().exactOptional(),
                              botClosed: z.string().exactOptional(),
                              networkErrorTitle: z.string().exactOptional(),
                              networkErrorMessage: z.string().exactOptional(),
                              popupBlockedTitle: z.string().exactOptional(),
                              popupBlockedDescription: z.string().exactOptional(),
                              popupBlockedButtonLabel: z.string().exactOptional(),
                              fileUploadError: z.string().exactOptional(),
                              fileUploadSizeError: z.string().exactOptional(),
                              whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      typingEmulation: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          speed: z.number().exactOptional(),
                          maxDelay: z.number().exactOptional(),
                          delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                          isDisabledOnFirstMessage: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      metadata: z
                        .object({
                          title: z.string().exactOptional(),
                          description: z.string().exactOptional(),
                          imageUrl: z.string().exactOptional(),
                          favIconUrl: z.string().exactOptional(),
                          customHeadCode: z.string().exactOptional(),
                          googleTagManagerId: z.string().exactOptional(),
                          allowIndexing: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      whatsApp: z.any().exactOptional(),
                      publicShare: z
                        .object({ isEnabled: z.boolean().exactOptional() })
                        .exactOptional(),
                      security: z
                        .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                        .exactOptional(),
                    }),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    icon: z.union([z.string(), z.null()]),
                    folderId: z.union([z.string(), z.null()]),
                    publicId: z.union([z.string(), z.null()]),
                    customDomain: z.union([z.string(), z.null()]),
                    workspaceId: z.string().min(1),
                    resultsTablePreferences: z.union([
                      z.object({
                        columnsOrder: z.array(z.string()),
                        columnsVisibility: z.record(z.string(), z.boolean()),
                        columnsWidth: z.record(z.string(), z.number()),
                      }),
                      z.null(),
                    ]),
                    isArchived: z.boolean(),
                    isClosed: z.boolean(),
                    whatsAppCredentialsId: z.union([z.string(), z.null()]),
                    riskLevel: z.union([z.number(), z.null()]),
                    spaceId: z.union([z.string(), z.null()]),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'json',
      z.object({
        typebot: z.union([
          z.object({
            version: z.enum(['6', '6.1']).exactOptional(),
            name: z.string().exactOptional(),
            icon: z.union([z.string(), z.null()]).exactOptional(),
            selectedThemeTemplateId: z.union([z.string(), z.null()]).exactOptional(),
            groups: z
              .array(
                z.object({
                  id: z.string(),
                  title: z.string(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  blocks: z.array(
                    z.union([
                      StartSchema,
                      z.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      z.union([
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
                      z.union([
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
                      z.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z
                            .literal('Webhook')
                            .meta({ description: 'Legacy name for HTTP Request block' }),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        ZapierSchema,
                      ]),
                      z.union([
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('openai'),
                          options: z
                            .union([
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                              }),
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                model: z.any().exactOptional(),
                                messages: z.any().exactOptional(),
                                tools: z.any().exactOptional(),
                                temperature: z.any().exactOptional(),
                                responseMapping: z.any().exactOptional(),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                model: z.any().exactOptional(),
                                input: z.any().exactOptional(),
                                instructions: z.any().exactOptional(),
                                voice: z.any().exactOptional(),
                                saveUrlInVariableId: z.any().exactOptional(),
                              }),
                              CreateTranscriptionSchema,
                            ])
                            .exactOptional(),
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
              )
              .exactOptional(),
            theme: z
              .object({
                general: z
                  .object({
                    font: z
                      .union([
                        z.string(),
                        z.union([
                          GoogleSchema,
                          z.object({
                            type: z.literal('Custom'),
                            family: z.string().exactOptional(),
                            css: z.string().exactOptional(),
                            url: z
                              .string()
                              .meta({ description: 'Deprecated, use `css` instead' })
                              .exactOptional(),
                          }),
                        ]),
                      ])
                      .exactOptional(),
                    background: z
                      .object({
                        type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                        content: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    progressBar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        color: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        placement: z.enum(['Top', 'Bottom']).exactOptional(),
                        thickness: z.number().exactOptional(),
                        position: z.enum(['fixed', 'absolute']).exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                chat: z
                  .object({
                    container: z
                      .object({
                        maxWidth: z.string().exactOptional(),
                        maxHeight: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    hostAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    guestAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    hostBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    guestBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    buttons: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    inputs: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                        placeholderColor: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    roundness: z
                      .enum(['none', 'medium', 'large'])
                      .meta({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      })
                      .exactOptional(),
                    buttonsInput: z
                      .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
                customCss: z.string().exactOptional(),
              })
              .exactOptional(),
            settings: z
              .object({
                general: z
                  .object({
                    isBrandingEnabled: z.boolean().exactOptional(),
                    isTypingEmulationEnabled: z.boolean().exactOptional(),
                    isInputPrefillEnabled: z.boolean().exactOptional(),
                    isHideQueryParamsEnabled: z.boolean().exactOptional(),
                    isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                    rememberUser: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        storage: z.enum(['session', 'local']).exactOptional(),
                      })
                      .exactOptional(),
                    systemMessages: z
                      .object({
                        invalidMessage: z.string().exactOptional(),
                        botClosed: z.string().exactOptional(),
                        networkErrorTitle: z.string().exactOptional(),
                        networkErrorMessage: z.string().exactOptional(),
                        popupBlockedTitle: z.string().exactOptional(),
                        popupBlockedDescription: z.string().exactOptional(),
                        popupBlockedButtonLabel: z.string().exactOptional(),
                        fileUploadError: z.string().exactOptional(),
                        fileUploadSizeError: z.string().exactOptional(),
                        whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                typingEmulation: z
                  .object({
                    enabled: z.boolean().exactOptional(),
                    speed: z.number().exactOptional(),
                    maxDelay: z.number().exactOptional(),
                    delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                    isDisabledOnFirstMessage: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    imageUrl: z.string().exactOptional(),
                    favIconUrl: z.string().exactOptional(),
                    customHeadCode: z.string().exactOptional(),
                    googleTagManagerId: z.string().exactOptional(),
                    allowIndexing: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                whatsApp: z
                  .object({
                    isEnabled: z.boolean().exactOptional(),
                    startCondition: z
                      .object({
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                        comparisons: z.array(
                          z.object({
                            id: z.string(),
                            comparisonOperator: z
                              .enum([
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
                              ])
                              .exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        ),
                      })
                      .exactOptional(),
                    sessionExpiryTimeout: z
                      .number()
                      .min(0.01)
                      .max(48)
                      .meta({ description: 'Expiration delay in hours after latest interaction' })
                      .exactOptional(),
                    errorAndMarketingStatusWebhookForwardUrl: z.url().exactOptional(),
                    isWebhookForwardingEnabled: z.boolean().exactOptional(),
                    webhookForwardingEventTypes: z
                      .array(z.enum(['all', 'errorStatuses', 'marketingStatuses']))
                      .exactOptional(),
                  })
                  .exactOptional(),
                publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
                security: z
                  .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                  .exactOptional(),
              })
              .exactOptional(),
            folderId: z.union([z.string(), z.null()]).exactOptional(),
            variables: z
              .array(
                z.object({
                  id: z.string(),
                  name: z.string(),
                  isSessionVariable: z.boolean().exactOptional(),
                  value: z
                    .union([
                      z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            edges: z
              .array(
                z.object({
                  id: z.string(),
                  from: z.union([
                    z.object({
                      blockId: z.string(),
                      itemId: z.string().exactOptional(),
                      pathId: z.string().exactOptional(),
                    }),
                    z.object({ eventId: z.string() }),
                  ]),
                  to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                }),
              )
              .exactOptional(),
            resultsTablePreferences: z
              .union([
                z.object({
                  columnsOrder: z.array(z.string()),
                  columnsVisibility: z.record(z.string(), z.boolean()),
                  columnsWidth: z.record(z.string(), z.number()),
                }),
                z.null(),
              ])
              .exactOptional(),
            publicId: z.union([z.string(), z.null()]).exactOptional(),
            customDomain: z.union([z.string(), z.null()]).exactOptional(),
            isClosed: z.boolean().exactOptional(),
            whatsAppCredentialsId: z.union([z.string(), z.null()]).exactOptional(),
            riskLevel: z.union([z.number(), z.null()]).exactOptional(),
            events: z
              .tuple([
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  type: z.literal('start'),
                }),
              ])
              .exactOptional(),
            updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
            spaceId: z.union([z.string(), z.null()]).exactOptional(),
          }),
          z.object({
            version: z.enum(['3', '4', '5']).exactOptional(),
            name: z.string().exactOptional(),
            icon: z.union([z.string(), z.null()]).exactOptional(),
            selectedThemeTemplateId: z.union([z.string(), z.null()]).exactOptional(),
            groups: z
              .array(
                z.object({
                  id: z.string(),
                  title: z.string(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  blocks: z.array(
                    z.union([
                      StartSchema,
                      z.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      z.union([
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
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('choice input'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              content: z.any().exactOptional(),
                              value: z.any().exactOptional(),
                              displayCondition: z.any().exactOptional(),
                            }),
                          ),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isMultipleChoice: z.boolean().exactOptional(),
                              buttonLabel: z.string().exactOptional(),
                              dynamicVariableId: z.string().exactOptional(),
                              isSearchable: z.boolean().exactOptional(),
                              searchInputPlaceholder: z.string().exactOptional(),
                              areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('file input'),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isRequired: z.boolean().exactOptional(),
                              isMultipleAllowed: z.boolean().exactOptional(),
                              labels: z
                                .object({
                                  placeholder: z.any().exactOptional(),
                                  button: z.any().exactOptional(),
                                  clear: z.any().exactOptional(),
                                  skip: z.any().exactOptional(),
                                  success: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              allowedFileTypes: z
                                .object({
                                  isEnabled: z.any().exactOptional(),
                                  types: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              capture: z.enum(['environment', 'user']).exactOptional(),
                              sizeLimit: z.number().exactOptional(),
                              visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('picture choice input'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              pictureSrc: z.any().exactOptional(),
                              title: z.any().exactOptional(),
                              description: z.any().exactOptional(),
                              value: z.any().exactOptional(),
                              displayCondition: z.any().exactOptional(),
                            }),
                          ),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isMultipleChoice: z.boolean().exactOptional(),
                              isSearchable: z.boolean().exactOptional(),
                              buttonLabel: z.string().exactOptional(),
                              searchInputPlaceholder: z.string().exactOptional(),
                              dynamicItems: z
                                .object({
                                  isEnabled: z.any().exactOptional(),
                                  titlesVariableId: z.any().exactOptional(),
                                  descriptionsVariableId: z.any().exactOptional(),
                                  pictureSrcsVariableId: z.any().exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      ]),
                      z.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Condition'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              content: z.any().exactOptional(),
                            }),
                          ),
                          options: z.any().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('AB test'),
                          items: z.tuple([
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              path: z.any().exactOptional(),
                            }),
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              path: z.any().exactOptional(),
                            }),
                          ]),
                          options: z
                            .object({ aPercent: z.number().min(0).max(100).exactOptional() })
                            .exactOptional(),
                        }),
                      ]),
                      z.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Google Sheets'),
                          options: z
                            .union([
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                referenceCell: z.any().exactOptional(),
                                filter: z.any().exactOptional(),
                                cellsToExtract: z.any().exactOptional(),
                                totalRowsToExtract: z.any().exactOptional(),
                              }),
                              InsertARowSchema,
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                cellsToUpsert: z.any().exactOptional(),
                                referenceCell: z.any().exactOptional(),
                                filter: z.any().exactOptional(),
                              }),
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                              }),
                            ])
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Make.com'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Pabbly'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z
                            .literal('Webhook')
                            .meta({ description: 'Legacy name for HTTP Request block' }),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Zapier'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                      ]),
                    ]),
                  ),
                }),
              )
              .exactOptional(),
            theme: z
              .object({
                general: z
                  .object({
                    font: z
                      .union([
                        z.string(),
                        z.union([
                          GoogleSchema,
                          z.object({
                            type: z.literal('Custom'),
                            family: z.string().exactOptional(),
                            css: z.string().exactOptional(),
                            url: z
                              .string()
                              .meta({ description: 'Deprecated, use `css` instead' })
                              .exactOptional(),
                          }),
                        ]),
                      ])
                      .exactOptional(),
                    background: z
                      .object({
                        type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                        content: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    progressBar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        color: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        placement: z.enum(['Top', 'Bottom']).exactOptional(),
                        thickness: z.number().exactOptional(),
                        position: z.enum(['fixed', 'absolute']).exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                chat: z
                  .object({
                    container: z
                      .object({
                        maxWidth: z.string().exactOptional(),
                        maxHeight: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    hostAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    guestAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    hostBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    guestBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    buttons: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    inputs: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                        placeholderColor: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    roundness: z
                      .enum(['none', 'medium', 'large'])
                      .meta({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      })
                      .exactOptional(),
                    buttonsInput: z
                      .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
                customCss: z.string().exactOptional(),
              })
              .exactOptional(),
            settings: z
              .object({
                general: z
                  .object({
                    isBrandingEnabled: z.boolean().exactOptional(),
                    isTypingEmulationEnabled: z.boolean().exactOptional(),
                    isInputPrefillEnabled: z.boolean().exactOptional(),
                    isHideQueryParamsEnabled: z.boolean().exactOptional(),
                    isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                    rememberUser: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        storage: z.enum(['session', 'local']).exactOptional(),
                      })
                      .exactOptional(),
                    systemMessages: z
                      .object({
                        invalidMessage: z.string().exactOptional(),
                        botClosed: z.string().exactOptional(),
                        networkErrorTitle: z.string().exactOptional(),
                        networkErrorMessage: z.string().exactOptional(),
                        popupBlockedTitle: z.string().exactOptional(),
                        popupBlockedDescription: z.string().exactOptional(),
                        popupBlockedButtonLabel: z.string().exactOptional(),
                        fileUploadError: z.string().exactOptional(),
                        fileUploadSizeError: z.string().exactOptional(),
                        whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                typingEmulation: z
                  .object({
                    enabled: z.boolean().exactOptional(),
                    speed: z.number().exactOptional(),
                    maxDelay: z.number().exactOptional(),
                    delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                    isDisabledOnFirstMessage: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    imageUrl: z.string().exactOptional(),
                    favIconUrl: z.string().exactOptional(),
                    customHeadCode: z.string().exactOptional(),
                    googleTagManagerId: z.string().exactOptional(),
                    allowIndexing: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                whatsApp: z
                  .object({
                    isEnabled: z.boolean().exactOptional(),
                    startCondition: z
                      .object({
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                        comparisons: z.array(
                          z.object({
                            id: z.string(),
                            comparisonOperator: z
                              .enum([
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
                              ])
                              .exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        ),
                      })
                      .exactOptional(),
                    sessionExpiryTimeout: z
                      .number()
                      .min(0.01)
                      .max(48)
                      .meta({ description: 'Expiration delay in hours after latest interaction' })
                      .exactOptional(),
                    errorAndMarketingStatusWebhookForwardUrl: z.url().exactOptional(),
                    isWebhookForwardingEnabled: z.boolean().exactOptional(),
                    webhookForwardingEventTypes: z
                      .array(z.enum(['all', 'errorStatuses', 'marketingStatuses']))
                      .exactOptional(),
                  })
                  .exactOptional(),
                publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
                security: z
                  .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                  .exactOptional(),
              })
              .exactOptional(),
            folderId: z.union([z.string(), z.null()]).exactOptional(),
            variables: z
              .array(
                z.object({
                  id: z.string(),
                  name: z.string(),
                  isSessionVariable: z.boolean().exactOptional(),
                  value: z
                    .union([
                      z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            edges: z
              .array(
                z.object({
                  id: z.string(),
                  from: z.union([
                    z.object({
                      blockId: z.string(),
                      itemId: z.string().exactOptional(),
                      pathId: z.string().exactOptional(),
                    }),
                    z.object({ eventId: z.string() }),
                  ]),
                  to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                }),
              )
              .exactOptional(),
            resultsTablePreferences: z
              .union([
                z.object({
                  columnsOrder: z.array(z.string()),
                  columnsVisibility: z.record(z.string(), z.boolean()),
                  columnsWidth: z.record(z.string(), z.number()),
                }),
                z.null(),
              ])
              .exactOptional(),
            publicId: z.union([z.string(), z.null()]).exactOptional(),
            customDomain: z.union([z.string(), z.null()]).exactOptional(),
            isClosed: z.boolean().exactOptional(),
            whatsAppCredentialsId: z.union([z.string(), z.null()]).exactOptional(),
            riskLevel: z.union([z.number(), z.null()]).exactOptional(),
            events: z.null().exactOptional(),
            updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
            spaceId: z.union([z.string(), z.null()]).exactOptional(),
          }),
        ]),
        overwrite: z
          .boolean()
          .meta({
            description:
              'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/publish',
    describeRoute({
      operationId: 'typebot-publishTypebot',
      summary: 'Publish a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.literal('success'),
                  warnings: z
                    .array(
                      z.object({ type: z.literal('trademarkInfringement'), trademark: z.string() }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/unpublish',
    describeRoute({
      operationId: 'typebot-unpublishTypebot',
      summary: 'Unpublish a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.object({ message: z.literal('success') })) },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/publishedTypebot',
    describeRoute({
      operationId: 'typebot-getPublishedTypebot',
      summary: 'Get published typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  publishedTypebot: z.union([
                    z.union([
                      z.object({
                        id: z.string(),
                        version: z.enum(['6', '6.1']),
                        createdAt: z.iso.datetime({ offset: true }),
                        updatedAt: z.iso.datetime({ offset: true }),
                        lastActivityAt: z
                          .union([z.iso.datetime({ offset: true }), z.null()])
                          .exactOptional(),
                        typebotId: z.string(),
                        groups: z.array(
                          z.object({
                            id: z.string(),
                            title: z.string(),
                            graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                            blocks: z.array(
                              z.union([
                                StartSchema,
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('text'),
                                    content: z
                                      .object({
                                        html: z.string().exactOptional(),
                                        richText: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        plainText: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ImageSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('video'),
                                    content: z
                                      .object({
                                        url: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        type: z
                                          .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                          .exactOptional(),
                                        height: z.any().exactOptional(),
                                        aspectRatio: z.string().exactOptional(),
                                        maxWidth: z.string().exactOptional(),
                                        queryParamsStr: z.string().exactOptional(),
                                        areControlsDisplayed: z.boolean().exactOptional(),
                                        isAutoplayEnabled: z.boolean().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('embed'),
                                    content: z
                                      .object({
                                        url: z.string().exactOptional(),
                                        height: z.any().exactOptional(),
                                        waitForEvent: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            name: z.any().exactOptional(),
                                            saveDataInVariableId: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  AudioSchema,
                                ]),
                                z.union([
                                  TextInputSchema,
                                  EmailInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('number input'),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        labels: z
                                          .object({
                                            placeholder: z.any().exactOptional(),
                                            button: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        min: z.any().exactOptional(),
                                        max: z.any().exactOptional(),
                                        step: z.any().exactOptional(),
                                        locale: z
                                          .string()
                                          .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                          .exactOptional(),
                                        style: z
                                          .enum(['decimal', 'currency', 'percent', 'unit'])
                                          .exactOptional(),
                                        currency: z.string().exactOptional(),
                                        unit: z
                                          .enum([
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
                                          ])
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  UrlInputSchema,
                                  PhoneNumberInputSchema,
                                  DateInputSchema,
                                  TimeInputSchema,
                                  PaymentInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('rating input'),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        buttonType: z.union([z.any(), z.any()]).exactOptional(),
                                        length: z.number().exactOptional(),
                                        startsAt: z.any().exactOptional(),
                                        labels: z
                                          .object({
                                            left: z.any().exactOptional(),
                                            right: z.any().exactOptional(),
                                            button: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        customIcon: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            svg: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  CardsSchema,
                                  ChoiceInputSchema,
                                  FileInputSchema,
                                  PictureChoiceInputSchema,
                                ]),
                                z.union([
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
                                z.union([
                                  ChatwootSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Analytics'),
                                    options: z
                                      .object({
                                        trackingId: z.string().exactOptional(),
                                        category: z.string().exactOptional(),
                                        action: z.string().exactOptional(),
                                        label: z.string().exactOptional(),
                                        value: z.any().exactOptional(),
                                        sendTo: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('OpenAI'),
                                    options: z
                                      .union([
                                        z.object({
                                          task: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          task: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          advancedSettings: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                        }),
                                        CreateImageSchema,
                                        CreateSpeechSchema,
                                      ])
                                      .exactOptional(),
                                  }),
                                  EmailSchema,
                                  PixelSchema,
                                  GoogleSheetsSchema,
                                  MakeComSchema,
                                  PabblySchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z
                                      .literal('Webhook')
                                      .meta({ description: 'Legacy name for HTTP Request block' }),
                                    options: z
                                      .object({
                                        variablesForTest: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        responseVariableMapping: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        isCustomBody: z.boolean().exactOptional(),
                                        isExecutedOnClient: z.boolean().exactOptional(),
                                        webhook: z
                                          .object({
                                            queryParams: z.any().exactOptional(),
                                            headers: z.any().exactOptional(),
                                            method: z.any().exactOptional(),
                                            url: z.any().exactOptional(),
                                            body: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        timeout: z.number().min(1).max(120).exactOptional(),
                                        proxyCredentialsId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ZapierSchema,
                                ]),
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('openai'),
                                    options: z
                                      .union([
                                        z.object({
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        AskAssistantSchema,
                                        z.object({
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          message: z.any().exactOptional(),
                                          instructions: z.any().exactOptional(),
                                          responseIdVariableId: z.any().exactOptional(),
                                          fileSearchVectorStoreIds: z.any().exactOptional(),
                                          fileSearchMaxNumResults: z.any().exactOptional(),
                                          fileSearchScoreThreshold: z.any().exactOptional(),
                                          webSearchEnabled: z.any().exactOptional(),
                                          codeInterpreterEnabled: z.any().exactOptional(),
                                          functions: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          prompt: z.any().exactOptional(),
                                          variablesToExtract: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          input: z.any().exactOptional(),
                                          instructions: z.any().exactOptional(),
                                          voice: z.any().exactOptional(),
                                          saveUrlInVariableId: z.any().exactOptional(),
                                        }),
                                        CreateTranscriptionSchema,
                                      ])
                                      .exactOptional(),
                                  }),
                                  CalComSchema,
                                  ChatNodeSchema,
                                  QrCodeSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('dify-ai'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          query: z.any().exactOptional(),
                                          conversationVariableId: z.any().exactOptional(),
                                          user: z.any().exactOptional(),
                                          inputs: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        QueryKnowledgeBaseSchema,
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('mistral'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          prompt: z.any().exactOptional(),
                                          variablesToExtract: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  ElevenlabsSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('anthropic'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          systemMessage: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          maxTokens: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          prompt: z.any().exactOptional(),
                                          variablesToExtract: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('together-ai'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('open-router'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  NocodbSchema,
                                  SegmentSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('groq'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  ZendeskSchema,
                                  PosthogSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('perplexity'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('deepseek'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          tools: z.any().exactOptional(),
                                          temperature: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('blink'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                        GetUsersSchema,
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          categoryId: z.any().exactOptional(),
                                          ribbonColor: z.any().exactOptional(),
                                          sections: z.any().exactOptional(),
                                          allowComments: z.any().exactOptional(),
                                          allowReactions: z.any().exactOptional(),
                                          userIds: z.any().exactOptional(),
                                          groupIds: z.any().exactOptional(),
                                          pushNotification: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                        }),
                                        SendChatMessageSchema,
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          url: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  GmailSchema,
                                ]),
                              ]),
                            ),
                          }),
                        ),
                        events: z.tuple([
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                            type: z.literal('start'),
                          }),
                        ]),
                        edges: z.array(
                          z.object({
                            id: z.string(),
                            from: z.union([
                              z.object({
                                blockId: z.string(),
                                itemId: z.string().exactOptional(),
                                pathId: z.string().exactOptional(),
                              }),
                              z.object({ eventId: z.string() }),
                            ]),
                            to: z.object({
                              groupId: z.string(),
                              blockId: z.string().exactOptional(),
                            }),
                          }),
                        ),
                        variables: z.array(
                          z.object({
                            id: z.string(),
                            name: z.string(),
                            isSessionVariable: z.boolean().exactOptional(),
                            value: z
                              .union([
                                z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                                z.null(),
                              ])
                              .exactOptional(),
                          }),
                        ),
                        theme: z.object({
                          general: z
                            .object({
                              font: z
                                .union([
                                  z.string(),
                                  z.union([
                                    GoogleSchema,
                                    z.object({
                                      type: z.literal('Custom'),
                                      family: z.string().exactOptional(),
                                      css: z.string().exactOptional(),
                                      url: z
                                        .string()
                                        .meta({ description: 'Deprecated, use `css` instead' })
                                        .exactOptional(),
                                    }),
                                  ]),
                                ])
                                .exactOptional(),
                              background: z
                                .object({
                                  type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                                  content: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              progressBar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  color: z.string().exactOptional(),
                                  backgroundColor: z.string().exactOptional(),
                                  placement: z.enum(['Top', 'Bottom']).exactOptional(),
                                  thickness: z.number().exactOptional(),
                                  position: z.enum(['fixed', 'absolute']).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          chat: z
                            .object({
                              container: z
                                .object({
                                  maxWidth: z.string().exactOptional(),
                                  maxHeight: z.string().exactOptional(),
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              hostAvatar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  url: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              guestAvatar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  url: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              hostBubbles: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              guestBubbles: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              buttons: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              inputs: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                  placeholderColor: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              roundness: z
                                .enum(['none', 'medium', 'large'])
                                .meta({
                                  description:
                                    'Deprecated, use `container.border.roundeness` instead',
                                })
                                .exactOptional(),
                              buttonsInput: z
                                .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          customCss: z.string().exactOptional(),
                        }),
                        settings: z.object({
                          general: z
                            .object({
                              isBrandingEnabled: z.boolean().exactOptional(),
                              isTypingEmulationEnabled: z.boolean().exactOptional(),
                              isInputPrefillEnabled: z.boolean().exactOptional(),
                              isHideQueryParamsEnabled: z.boolean().exactOptional(),
                              isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                              rememberUser: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  storage: z.enum(['session', 'local']).exactOptional(),
                                })
                                .exactOptional(),
                              systemMessages: z
                                .object({
                                  invalidMessage: z.string().exactOptional(),
                                  botClosed: z.string().exactOptional(),
                                  networkErrorTitle: z.string().exactOptional(),
                                  networkErrorMessage: z.string().exactOptional(),
                                  popupBlockedTitle: z.string().exactOptional(),
                                  popupBlockedDescription: z.string().exactOptional(),
                                  popupBlockedButtonLabel: z.string().exactOptional(),
                                  fileUploadError: z.string().exactOptional(),
                                  fileUploadSizeError: z.string().exactOptional(),
                                  whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          typingEmulation: z
                            .object({
                              enabled: z.boolean().exactOptional(),
                              speed: z.number().exactOptional(),
                              maxDelay: z.number().exactOptional(),
                              delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                              isDisabledOnFirstMessage: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                          metadata: z
                            .object({
                              title: z.string().exactOptional(),
                              description: z.string().exactOptional(),
                              imageUrl: z.string().exactOptional(),
                              favIconUrl: z.string().exactOptional(),
                              customHeadCode: z.string().exactOptional(),
                              googleTagManagerId: z.string().exactOptional(),
                              allowIndexing: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                          whatsApp: z.any().exactOptional(),
                          publicShare: z
                            .object({ isEnabled: z.boolean().exactOptional() })
                            .exactOptional(),
                          security: z
                            .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                            .exactOptional(),
                        }),
                      }),
                      z.object({
                        id: z.string(),
                        version: z.enum(['3', '4', '5']),
                        createdAt: z.iso.datetime({ offset: true }),
                        updatedAt: z.iso.datetime({ offset: true }),
                        lastActivityAt: z
                          .union([z.iso.datetime({ offset: true }), z.null()])
                          .exactOptional(),
                        typebotId: z.string(),
                        groups: z.array(
                          z.object({
                            id: z.string(),
                            title: z.string(),
                            graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                            blocks: z.array(
                              z.union([
                                StartSchema,
                                z.union([
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('text'),
                                    content: z
                                      .object({
                                        html: z.string().exactOptional(),
                                        richText: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        plainText: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  ImageSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('video'),
                                    content: z
                                      .object({
                                        url: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        type: z
                                          .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                          .exactOptional(),
                                        height: z.any().exactOptional(),
                                        aspectRatio: z.string().exactOptional(),
                                        maxWidth: z.string().exactOptional(),
                                        queryParamsStr: z.string().exactOptional(),
                                        areControlsDisplayed: z.boolean().exactOptional(),
                                        isAutoplayEnabled: z.boolean().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('embed'),
                                    content: z
                                      .object({
                                        url: z.string().exactOptional(),
                                        height: z.any().exactOptional(),
                                        waitForEvent: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            name: z.any().exactOptional(),
                                            saveDataInVariableId: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  AudioSchema,
                                ]),
                                z.union([
                                  TextInputSchema,
                                  EmailInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('number input'),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        labels: z
                                          .object({
                                            placeholder: z.any().exactOptional(),
                                            button: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        min: z.any().exactOptional(),
                                        max: z.any().exactOptional(),
                                        step: z.any().exactOptional(),
                                        locale: z
                                          .string()
                                          .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                          .exactOptional(),
                                        style: z
                                          .enum(['decimal', 'currency', 'percent', 'unit'])
                                          .exactOptional(),
                                        currency: z.string().exactOptional(),
                                        unit: z
                                          .enum([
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
                                          ])
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  UrlInputSchema,
                                  PhoneNumberInputSchema,
                                  DateInputSchema,
                                  TimeInputSchema,
                                  PaymentInputSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('rating input'),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        buttonType: z.union([z.any(), z.any()]).exactOptional(),
                                        length: z.number().exactOptional(),
                                        startsAt: z.any().exactOptional(),
                                        labels: z
                                          .object({
                                            left: z.any().exactOptional(),
                                            right: z.any().exactOptional(),
                                            button: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        customIcon: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            svg: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  CardsSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('choice input'),
                                    items: z.array(
                                      z.object({
                                        id: z.any().exactOptional(),
                                        blockId: z.any().exactOptional(),
                                        outgoingEdgeId: z.any().exactOptional(),
                                        content: z.any().exactOptional(),
                                        value: z.any().exactOptional(),
                                        displayCondition: z.any().exactOptional(),
                                      }),
                                    ),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        isMultipleChoice: z.boolean().exactOptional(),
                                        buttonLabel: z.string().exactOptional(),
                                        dynamicVariableId: z.string().exactOptional(),
                                        isSearchable: z.boolean().exactOptional(),
                                        searchInputPlaceholder: z.string().exactOptional(),
                                        areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('file input'),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        isRequired: z.boolean().exactOptional(),
                                        isMultipleAllowed: z.boolean().exactOptional(),
                                        labels: z
                                          .object({
                                            placeholder: z.any().exactOptional(),
                                            button: z.any().exactOptional(),
                                            clear: z.any().exactOptional(),
                                            skip: z.any().exactOptional(),
                                            success: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        allowedFileTypes: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            types: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        capture: z.enum(['environment', 'user']).exactOptional(),
                                        sizeLimit: z.number().exactOptional(),
                                        visibility: z
                                          .enum(['Auto', 'Public', 'Private'])
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('picture choice input'),
                                    items: z.array(
                                      z.object({
                                        id: z.any().exactOptional(),
                                        blockId: z.any().exactOptional(),
                                        outgoingEdgeId: z.any().exactOptional(),
                                        pictureSrc: z.any().exactOptional(),
                                        title: z.any().exactOptional(),
                                        description: z.any().exactOptional(),
                                        value: z.any().exactOptional(),
                                        displayCondition: z.any().exactOptional(),
                                      }),
                                    ),
                                    options: z
                                      .object({
                                        variableId: z.string().exactOptional(),
                                        isMultipleChoice: z.boolean().exactOptional(),
                                        isSearchable: z.boolean().exactOptional(),
                                        buttonLabel: z.string().exactOptional(),
                                        searchInputPlaceholder: z.string().exactOptional(),
                                        dynamicItems: z
                                          .object({
                                            isEnabled: z.any().exactOptional(),
                                            titlesVariableId: z.any().exactOptional(),
                                            descriptionsVariableId: z.any().exactOptional(),
                                            pictureSrcsVariableId: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                ]),
                                z.union([
                                  CodeSchema,
                                  RedirectSchema,
                                  SetVariableSchema,
                                  TypebotLinkSchema,
                                  WaitSchema,
                                  JumpSchema,
                                  ReturnSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Condition'),
                                    items: z.array(
                                      z.object({
                                        id: z.any().exactOptional(),
                                        blockId: z.any().exactOptional(),
                                        outgoingEdgeId: z.any().exactOptional(),
                                        content: z.any().exactOptional(),
                                      }),
                                    ),
                                    options: z.any().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('AB test'),
                                    items: z.tuple([
                                      z.object({
                                        id: z.any().exactOptional(),
                                        blockId: z.any().exactOptional(),
                                        outgoingEdgeId: z.any().exactOptional(),
                                        path: z.any().exactOptional(),
                                      }),
                                      z.object({
                                        id: z.any().exactOptional(),
                                        blockId: z.any().exactOptional(),
                                        outgoingEdgeId: z.any().exactOptional(),
                                        path: z.any().exactOptional(),
                                      }),
                                    ]),
                                    options: z
                                      .object({
                                        aPercent: z.number().min(0).max(100).exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                ]),
                                z.union([
                                  ChatwootSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Analytics'),
                                    options: z
                                      .object({
                                        trackingId: z.string().exactOptional(),
                                        category: z.string().exactOptional(),
                                        action: z.string().exactOptional(),
                                        label: z.string().exactOptional(),
                                        value: z.any().exactOptional(),
                                        sendTo: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('OpenAI'),
                                    options: z
                                      .union([
                                        z.object({
                                          task: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          task: z.any().exactOptional(),
                                          model: z.any().exactOptional(),
                                          messages: z.any().exactOptional(),
                                          advancedSettings: z.any().exactOptional(),
                                          responseMapping: z.any().exactOptional(),
                                          credentialsId: z.any().exactOptional(),
                                          baseUrl: z.any().exactOptional(),
                                          apiVersion: z.any().exactOptional(),
                                        }),
                                        CreateImageSchema,
                                        CreateSpeechSchema,
                                      ])
                                      .exactOptional(),
                                  }),
                                  EmailSchema,
                                  PixelSchema,
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Google Sheets'),
                                    options: z
                                      .union([
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          sheetId: z.any().exactOptional(),
                                          spreadsheetId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          referenceCell: z.any().exactOptional(),
                                          filter: z.any().exactOptional(),
                                          cellsToExtract: z.any().exactOptional(),
                                          totalRowsToExtract: z.any().exactOptional(),
                                        }),
                                        InsertARowSchema,
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          sheetId: z.any().exactOptional(),
                                          spreadsheetId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                          cellsToUpsert: z.any().exactOptional(),
                                          referenceCell: z.any().exactOptional(),
                                          filter: z.any().exactOptional(),
                                        }),
                                        z.object({
                                          credentialsId: z.any().exactOptional(),
                                          sheetId: z.any().exactOptional(),
                                          spreadsheetId: z.any().exactOptional(),
                                          action: z.any().exactOptional(),
                                        }),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Make.com'),
                                    options: z
                                      .object({
                                        variablesForTest: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        responseVariableMapping: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        isCustomBody: z.boolean().exactOptional(),
                                        isExecutedOnClient: z.boolean().exactOptional(),
                                        webhook: z
                                          .object({
                                            id: z.any().exactOptional(),
                                            queryParams: z.any().exactOptional(),
                                            headers: z.any().exactOptional(),
                                            method: z.any().exactOptional(),
                                            url: z.any().exactOptional(),
                                            body: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        timeout: z.number().min(1).max(120).exactOptional(),
                                        proxyCredentialsId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Pabbly'),
                                    options: z
                                      .object({
                                        variablesForTest: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        responseVariableMapping: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        isCustomBody: z.boolean().exactOptional(),
                                        isExecutedOnClient: z.boolean().exactOptional(),
                                        webhook: z
                                          .object({
                                            id: z.any().exactOptional(),
                                            queryParams: z.any().exactOptional(),
                                            headers: z.any().exactOptional(),
                                            method: z.any().exactOptional(),
                                            url: z.any().exactOptional(),
                                            body: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        timeout: z.number().min(1).max(120).exactOptional(),
                                        proxyCredentialsId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z
                                      .literal('Webhook')
                                      .meta({ description: 'Legacy name for HTTP Request block' }),
                                    options: z
                                      .object({
                                        variablesForTest: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        responseVariableMapping: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        isCustomBody: z.boolean().exactOptional(),
                                        isExecutedOnClient: z.boolean().exactOptional(),
                                        webhook: z
                                          .object({
                                            id: z.any().exactOptional(),
                                            queryParams: z.any().exactOptional(),
                                            headers: z.any().exactOptional(),
                                            method: z.any().exactOptional(),
                                            url: z.any().exactOptional(),
                                            body: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        timeout: z.number().min(1).max(120).exactOptional(),
                                        proxyCredentialsId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                  z.object({
                                    id: z.string(),
                                    outgoingEdgeId: z.string().exactOptional(),
                                    type: z.literal('Zapier'),
                                    options: z
                                      .object({
                                        variablesForTest: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        responseVariableMapping: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        isCustomBody: z.boolean().exactOptional(),
                                        isExecutedOnClient: z.boolean().exactOptional(),
                                        webhook: z
                                          .object({
                                            id: z.any().exactOptional(),
                                            queryParams: z.any().exactOptional(),
                                            headers: z.any().exactOptional(),
                                            method: z.any().exactOptional(),
                                            url: z.any().exactOptional(),
                                            body: z.any().exactOptional(),
                                          })
                                          .exactOptional(),
                                        timeout: z.number().min(1).max(120).exactOptional(),
                                        proxyCredentialsId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    webhookId: z.string().exactOptional(),
                                  }),
                                ]),
                              ]),
                            ),
                          }),
                        ),
                        events: z.null(),
                        edges: z.array(
                          z.object({
                            id: z.string(),
                            from: z.union([
                              z.object({
                                blockId: z.string(),
                                itemId: z.string().exactOptional(),
                                pathId: z.string().exactOptional(),
                              }),
                              z.object({ eventId: z.string() }),
                            ]),
                            to: z.object({
                              groupId: z.string(),
                              blockId: z.string().exactOptional(),
                            }),
                          }),
                        ),
                        variables: z.array(
                          z.object({
                            id: z.string(),
                            name: z.string(),
                            isSessionVariable: z.boolean().exactOptional(),
                            value: z
                              .union([
                                z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                                z.null(),
                              ])
                              .exactOptional(),
                          }),
                        ),
                        theme: z.object({
                          general: z
                            .object({
                              font: z
                                .union([
                                  z.string(),
                                  z.union([
                                    GoogleSchema,
                                    z.object({
                                      type: z.literal('Custom'),
                                      family: z.string().exactOptional(),
                                      css: z.string().exactOptional(),
                                      url: z
                                        .string()
                                        .meta({ description: 'Deprecated, use `css` instead' })
                                        .exactOptional(),
                                    }),
                                  ]),
                                ])
                                .exactOptional(),
                              background: z
                                .object({
                                  type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                                  content: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              progressBar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  color: z.string().exactOptional(),
                                  backgroundColor: z.string().exactOptional(),
                                  placement: z.enum(['Top', 'Bottom']).exactOptional(),
                                  thickness: z.number().exactOptional(),
                                  position: z.enum(['fixed', 'absolute']).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          chat: z
                            .object({
                              container: z
                                .object({
                                  maxWidth: z.string().exactOptional(),
                                  maxHeight: z.string().exactOptional(),
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              hostAvatar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  url: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              guestAvatar: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  url: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              hostBubbles: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              guestBubbles: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              buttons: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              inputs: z
                                .object({
                                  backgroundColor: z.string().exactOptional(),
                                  color: z.string().exactOptional(),
                                  blur: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                  shadow: z
                                    .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                    .exactOptional(),
                                  border: z
                                    .object({
                                      thickness: z.number().exactOptional(),
                                      color: z.string().exactOptional(),
                                      roundeness: z
                                        .enum(['none', 'medium', 'large', 'custom'])
                                        .exactOptional(),
                                      customRoundeness: z.number().exactOptional(),
                                      opacity: z.number().min(0).max(1).exactOptional(),
                                    })
                                    .exactOptional(),
                                  placeholderColor: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              roundness: z
                                .enum(['none', 'medium', 'large'])
                                .meta({
                                  description:
                                    'Deprecated, use `container.border.roundeness` instead',
                                })
                                .exactOptional(),
                              buttonsInput: z
                                .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          customCss: z.string().exactOptional(),
                        }),
                        settings: z.object({
                          general: z
                            .object({
                              isBrandingEnabled: z.boolean().exactOptional(),
                              isTypingEmulationEnabled: z.boolean().exactOptional(),
                              isInputPrefillEnabled: z.boolean().exactOptional(),
                              isHideQueryParamsEnabled: z.boolean().exactOptional(),
                              isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                              rememberUser: z
                                .object({
                                  isEnabled: z.boolean().exactOptional(),
                                  storage: z.enum(['session', 'local']).exactOptional(),
                                })
                                .exactOptional(),
                              systemMessages: z
                                .object({
                                  invalidMessage: z.string().exactOptional(),
                                  botClosed: z.string().exactOptional(),
                                  networkErrorTitle: z.string().exactOptional(),
                                  networkErrorMessage: z.string().exactOptional(),
                                  popupBlockedTitle: z.string().exactOptional(),
                                  popupBlockedDescription: z.string().exactOptional(),
                                  popupBlockedButtonLabel: z.string().exactOptional(),
                                  fileUploadError: z.string().exactOptional(),
                                  fileUploadSizeError: z.string().exactOptional(),
                                  whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          typingEmulation: z
                            .object({
                              enabled: z.boolean().exactOptional(),
                              speed: z.number().exactOptional(),
                              maxDelay: z.number().exactOptional(),
                              delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                              isDisabledOnFirstMessage: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                          metadata: z
                            .object({
                              title: z.string().exactOptional(),
                              description: z.string().exactOptional(),
                              imageUrl: z.string().exactOptional(),
                              favIconUrl: z.string().exactOptional(),
                              customHeadCode: z.string().exactOptional(),
                              googleTagManagerId: z.string().exactOptional(),
                              allowIndexing: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                          whatsApp: z.any().exactOptional(),
                          publicShare: z
                            .object({ isEnabled: z.boolean().exactOptional() })
                            .exactOptional(),
                          security: z
                            .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                            .exactOptional(),
                        }),
                      }),
                    ]),
                    z.null(),
                  ]),
                  version: z
                    .union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])])
                    .meta({
                      description:
                        'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        migrateToLatestVersion: z
          .stringbool()
          .default(false)
          .meta({
            description: 'If enabled, the typebot will be converted to the latest schema version',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/import',
    describeRoute({
      operationId: 'typebot-importTypebot',
      summary: 'Import a typebot',
      tags: ['Typebot'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  typebot: z.object({
                    version: z.enum(['6', '6.1']),
                    id: z.string(),
                    name: z.string(),
                    events: z.tuple([
                      z.object({
                        id: z.string(),
                        outgoingEdgeId: z.string().exactOptional(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        type: z.literal('start'),
                      }),
                    ]),
                    groups: z.array(
                      z.object({
                        id: z.string(),
                        title: z.string(),
                        graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                        blocks: z.array(
                          z.union([
                            StartSchema,
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('text'),
                                content: z
                                  .object({
                                    html: z.string().exactOptional(),
                                    richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                    plainText: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ImageSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('video'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    id: z.string().exactOptional(),
                                    type: z
                                      .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                                      .exactOptional(),
                                    height: z.any().exactOptional(),
                                    aspectRatio: z.string().exactOptional(),
                                    maxWidth: z.string().exactOptional(),
                                    queryParamsStr: z.string().exactOptional(),
                                    areControlsDisplayed: z.boolean().exactOptional(),
                                    isAutoplayEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('embed'),
                                content: z
                                  .object({
                                    url: z.string().exactOptional(),
                                    height: z.any().exactOptional(),
                                    waitForEvent: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        name: z.string().exactOptional(),
                                        saveDataInVariableId: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              AudioSchema,
                            ]),
                            z.union([
                              TextInputSchema,
                              EmailInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('number input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    labels: z
                                      .object({
                                        placeholder: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    min: z.any().exactOptional(),
                                    max: z.any().exactOptional(),
                                    step: z.any().exactOptional(),
                                    locale: z
                                      .string()
                                      .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                      .exactOptional(),
                                    style: z
                                      .enum(['decimal', 'currency', 'percent', 'unit'])
                                      .exactOptional(),
                                    currency: z.string().exactOptional(),
                                    unit: z
                                      .enum([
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
                                      ])
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              UrlInputSchema,
                              PhoneNumberInputSchema,
                              DateInputSchema,
                              TimeInputSchema,
                              PaymentInputSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('rating input'),
                                options: z
                                  .object({
                                    variableId: z.string().exactOptional(),
                                    buttonType: z
                                      .union([z.literal('Icons'), z.literal('Numbers')])
                                      .exactOptional(),
                                    length: z.number().exactOptional(),
                                    startsAt: z.any().exactOptional(),
                                    labels: z
                                      .object({
                                        left: z.string().exactOptional(),
                                        right: z.string().exactOptional(),
                                        button: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    customIcon: z
                                      .object({
                                        isEnabled: z.boolean().exactOptional(),
                                        svg: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    isOneClickSubmitEnabled: z.boolean().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              CardsSchema,
                              ChoiceInputSchema,
                              FileInputSchema,
                              PictureChoiceInputSchema,
                            ]),
                            z.union([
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
                            z.union([
                              ChatwootSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('Google Analytics'),
                                options: z
                                  .object({
                                    trackingId: z.string().exactOptional(),
                                    category: z.string().exactOptional(),
                                    action: z.string().exactOptional(),
                                    label: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                    sendTo: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('OpenAI'),
                                options: z
                                  .union([
                                    z.object({
                                      task: z.any().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    z.object({
                                      task: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      advancedSettings: z
                                        .object({ temperature: z.any().exactOptional() })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                    }),
                                    CreateImageSchema,
                                    CreateSpeechSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              EmailSchema,
                              PixelSchema,
                              GoogleSheetsSchema,
                              MakeComSchema,
                              PabblySchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z
                                  .literal('Webhook')
                                  .meta({ description: 'Legacy name for HTTP Request block' }),
                                options: z
                                  .object({
                                    variablesForTest: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          value: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    responseVariableMapping: z
                                      .array(
                                        z.object({
                                          id: z.any().exactOptional(),
                                          variableId: z.any().exactOptional(),
                                          bodyPath: z.any().exactOptional(),
                                        }),
                                      )
                                      .exactOptional(),
                                    isCustomBody: z.boolean().exactOptional(),
                                    isExecutedOnClient: z.boolean().exactOptional(),
                                    webhook: z
                                      .object({
                                        queryParams: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        headers: z
                                          .array(z.union([z.any(), z.null()]))
                                          .exactOptional(),
                                        method: z
                                          .enum([
                                            'POST',
                                            'GET',
                                            'PUT',
                                            'DELETE',
                                            'PATCH',
                                            'HEAD',
                                            'CONNECT',
                                            'OPTIONS',
                                            'TRACE',
                                          ])
                                          .exactOptional(),
                                        url: z.string().exactOptional(),
                                        body: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    timeout: z.number().min(1).max(120).exactOptional(),
                                    proxyCredentialsId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                              ZapierSchema,
                            ]),
                            z.union([
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('openai'),
                                options: z
                                  .union([
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    AskAssistantSchema,
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Ask Model'),
                                      model: z.string().exactOptional(),
                                      message: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      responseIdVariableId: z.string().exactOptional(),
                                      fileSearchVectorStoreIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      fileSearchMaxNumResults: z.any().exactOptional(),
                                      fileSearchScoreThreshold: z.any().exactOptional(),
                                      webSearchEnabled: z.boolean().exactOptional(),
                                      codeInterpreterEnabled: z.boolean().exactOptional(),
                                      functions: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      baseUrl: z.string().exactOptional(),
                                      apiVersion: z.string().exactOptional(),
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create speech'),
                                      model: z.string().exactOptional(),
                                      input: z.string().exactOptional(),
                                      instructions: z.string().exactOptional(),
                                      voice: z
                                        .enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])
                                        .exactOptional(),
                                      saveUrlInVariableId: z.string().exactOptional(),
                                    }),
                                    CreateTranscriptionSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              CalComSchema,
                              ChatNodeSchema,
                              QrCodeSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('dify-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      query: z.string().exactOptional(),
                                      conversationVariableId: z.string().exactOptional(),
                                      user: z.string().exactOptional(),
                                      inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      responseMapping: z.any().exactOptional(),
                                    }),
                                    QueryKnowledgeBaseSchema,
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('mistral'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ElevenlabsSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('anthropic'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create Chat Message'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      systemMessage: z.string().exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      maxTokens: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Generate variables'),
                                      model: z.string().exactOptional(),
                                      prompt: z.string().exactOptional(),
                                      variablesToExtract: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('together-ai'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('open-router'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              NocodbSchema,
                              SegmentSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('groq'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              ZendeskSchema,
                              PosthogSchema,
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('perplexity'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('deepseek'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Create chat completion'),
                                      model: z.string().exactOptional(),
                                      messages: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                                      temperature: z.any().exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                id: z.string(),
                                outgoingEdgeId: z.string().exactOptional(),
                                type: z.literal('blink'),
                                options: z
                                  .union([
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.any().exactOptional(),
                                    }),
                                    GetUsersSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Send Feed Event'),
                                      categoryId: z.string().exactOptional(),
                                      ribbonColor: z.string().exactOptional(),
                                      sections: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      allowComments: z.boolean().exactOptional(),
                                      allowReactions: z.boolean().exactOptional(),
                                      userIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      groupIds: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                      pushNotification: z
                                        .object({
                                          title: z.any().exactOptional(),
                                          text: z.any().exactOptional(),
                                        })
                                        .exactOptional(),
                                      responseMapping: z
                                        .array(z.union([z.any(), z.null()]))
                                        .exactOptional(),
                                    }),
                                    SendChatMessageSchema,
                                    z.object({
                                      credentialsId: z.string().exactOptional(),
                                      action: z.literal('Redirect'),
                                      url: z.string().exactOptional(),
                                    }),
                                  ])
                                  .exactOptional(),
                              }),
                              GmailSchema,
                            ]),
                          ]),
                        ),
                      }),
                    ),
                    edges: z.array(
                      z.object({
                        id: z.string(),
                        from: z.union([
                          z.object({
                            blockId: z.string(),
                            itemId: z.string().exactOptional(),
                            pathId: z.string().exactOptional(),
                          }),
                          z.object({ eventId: z.string() }),
                        ]),
                        to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                      }),
                    ),
                    variables: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        isSessionVariable: z.boolean().exactOptional(),
                        value: z
                          .union([
                            z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                            z.null(),
                          ])
                          .exactOptional(),
                      }),
                    ),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    selectedThemeTemplateId: z.union([z.string(), z.null()]),
                    settings: z.object({
                      general: z
                        .object({
                          isBrandingEnabled: z.boolean().exactOptional(),
                          isTypingEmulationEnabled: z.boolean().exactOptional(),
                          isInputPrefillEnabled: z.boolean().exactOptional(),
                          isHideQueryParamsEnabled: z.boolean().exactOptional(),
                          isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                          rememberUser: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              storage: z.enum(['session', 'local']).exactOptional(),
                            })
                            .exactOptional(),
                          systemMessages: z
                            .object({
                              invalidMessage: z.string().exactOptional(),
                              botClosed: z.string().exactOptional(),
                              networkErrorTitle: z.string().exactOptional(),
                              networkErrorMessage: z.string().exactOptional(),
                              popupBlockedTitle: z.string().exactOptional(),
                              popupBlockedDescription: z.string().exactOptional(),
                              popupBlockedButtonLabel: z.string().exactOptional(),
                              fileUploadError: z.string().exactOptional(),
                              fileUploadSizeError: z.string().exactOptional(),
                              whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      typingEmulation: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          speed: z.number().exactOptional(),
                          maxDelay: z.number().exactOptional(),
                          delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                          isDisabledOnFirstMessage: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      metadata: z
                        .object({
                          title: z.string().exactOptional(),
                          description: z.string().exactOptional(),
                          imageUrl: z.string().exactOptional(),
                          favIconUrl: z.string().exactOptional(),
                          customHeadCode: z.string().exactOptional(),
                          googleTagManagerId: z.string().exactOptional(),
                          allowIndexing: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                      whatsApp: z.any().exactOptional(),
                      publicShare: z
                        .object({ isEnabled: z.boolean().exactOptional() })
                        .exactOptional(),
                      security: z
                        .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                        .exactOptional(),
                    }),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    icon: z.union([z.string(), z.null()]),
                    folderId: z.union([z.string(), z.null()]),
                    publicId: z.union([z.string(), z.null()]),
                    customDomain: z.union([z.string(), z.null()]),
                    workspaceId: z.string().min(1),
                    resultsTablePreferences: z.union([
                      z.object({
                        columnsOrder: z.array(z.string()),
                        columnsVisibility: z.record(z.string(), z.boolean()),
                        columnsWidth: z.record(z.string(), z.number()),
                      }),
                      z.null(),
                    ]),
                    isArchived: z.boolean(),
                    isClosed: z.boolean(),
                    whatsAppCredentialsId: z.union([z.string(), z.null()]),
                    riskLevel: z.union([z.number(), z.null()]),
                    spaceId: z.union([z.string(), z.null()]),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        typebot: z
          .union([
            z.object({
              version: z.enum(['6', '6.1']),
              name: z.string(),
              events: z.tuple([
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  type: z.literal('start'),
                }),
              ]),
              groups: z.array(
                z.object({
                  id: z.string(),
                  title: z.string(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  blocks: z.array(
                    z.union([
                      StartSchema,
                      z.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      z.union([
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
                      z.union([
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
                      z.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z
                            .literal('Webhook')
                            .meta({ description: 'Legacy name for HTTP Request block' }),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        ZapierSchema,
                      ]),
                      z.union([
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('openai'),
                          options: z
                            .union([
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                              }),
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                model: z.any().exactOptional(),
                                messages: z.any().exactOptional(),
                                tools: z.any().exactOptional(),
                                temperature: z.any().exactOptional(),
                                responseMapping: z.any().exactOptional(),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              z.object({
                                baseUrl: z.any().exactOptional(),
                                apiVersion: z.any().exactOptional(),
                                credentialsId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                model: z.any().exactOptional(),
                                input: z.any().exactOptional(),
                                instructions: z.any().exactOptional(),
                                voice: z.any().exactOptional(),
                                saveUrlInVariableId: z.any().exactOptional(),
                              }),
                              CreateTranscriptionSchema,
                            ])
                            .exactOptional(),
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
              edges: z.array(
                z.object({
                  id: z.string(),
                  from: z.union([
                    z.object({
                      blockId: z.string(),
                      itemId: z.string().exactOptional(),
                      pathId: z.string().exactOptional(),
                    }),
                    z.object({ eventId: z.string() }),
                  ]),
                  to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                }),
              ),
              variables: z.array(
                z.object({
                  id: z.string(),
                  name: z.string(),
                  isSessionVariable: z.boolean().exactOptional(),
                  value: z
                    .union([
                      z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              ),
              theme: z.object({
                general: z
                  .object({
                    font: z
                      .union([
                        z.string(),
                        z.union([
                          GoogleSchema,
                          z.object({
                            type: z.literal('Custom'),
                            family: z.string().exactOptional(),
                            css: z.string().exactOptional(),
                            url: z
                              .string()
                              .meta({ description: 'Deprecated, use `css` instead' })
                              .exactOptional(),
                          }),
                        ]),
                      ])
                      .exactOptional(),
                    background: z
                      .object({
                        type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                        content: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    progressBar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        color: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        placement: z.enum(['Top', 'Bottom']).exactOptional(),
                        thickness: z.number().exactOptional(),
                        position: z.enum(['fixed', 'absolute']).exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                chat: z
                  .object({
                    container: z
                      .object({
                        maxWidth: z.string().exactOptional(),
                        maxHeight: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    hostAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    guestAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    hostBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    guestBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    buttons: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    inputs: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                        placeholderColor: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    roundness: z
                      .enum(['none', 'medium', 'large'])
                      .meta({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      })
                      .exactOptional(),
                    buttonsInput: z
                      .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
                customCss: z.string().exactOptional(),
              }),
              settings: z.object({
                general: z
                  .object({
                    isBrandingEnabled: z.boolean().exactOptional(),
                    isTypingEmulationEnabled: z.boolean().exactOptional(),
                    isInputPrefillEnabled: z.boolean().exactOptional(),
                    isHideQueryParamsEnabled: z.boolean().exactOptional(),
                    isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                    rememberUser: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        storage: z.enum(['session', 'local']).exactOptional(),
                      })
                      .exactOptional(),
                    systemMessages: z
                      .object({
                        invalidMessage: z.string().exactOptional(),
                        botClosed: z.string().exactOptional(),
                        networkErrorTitle: z.string().exactOptional(),
                        networkErrorMessage: z.string().exactOptional(),
                        popupBlockedTitle: z.string().exactOptional(),
                        popupBlockedDescription: z.string().exactOptional(),
                        popupBlockedButtonLabel: z.string().exactOptional(),
                        fileUploadError: z.string().exactOptional(),
                        fileUploadSizeError: z.string().exactOptional(),
                        whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                typingEmulation: z
                  .object({
                    enabled: z.boolean().exactOptional(),
                    speed: z.number().exactOptional(),
                    maxDelay: z.number().exactOptional(),
                    delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                    isDisabledOnFirstMessage: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    imageUrl: z.string().exactOptional(),
                    favIconUrl: z.string().exactOptional(),
                    customHeadCode: z.string().exactOptional(),
                    googleTagManagerId: z.string().exactOptional(),
                    allowIndexing: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                whatsApp: z
                  .object({
                    isEnabled: z.boolean().exactOptional(),
                    startCondition: z
                      .object({
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                        comparisons: z.array(
                          z.object({
                            id: z.string(),
                            comparisonOperator: z
                              .enum([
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
                              ])
                              .exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        ),
                      })
                      .exactOptional(),
                    sessionExpiryTimeout: z
                      .number()
                      .min(0.01)
                      .max(48)
                      .meta({ description: 'Expiration delay in hours after latest interaction' })
                      .exactOptional(),
                    errorAndMarketingStatusWebhookForwardUrl: z.url().exactOptional(),
                    isWebhookForwardingEnabled: z.boolean().exactOptional(),
                    webhookForwardingEventTypes: z
                      .array(z.enum(['all', 'errorStatuses', 'marketingStatuses']))
                      .exactOptional(),
                  })
                  .exactOptional(),
                publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
                security: z
                  .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                  .exactOptional(),
              }),
              icon: z.union([z.string(), z.null()]),
              folderId: z.union([z.string(), z.null()]),
              resultsTablePreferences: z
                .union([
                  z.object({
                    columnsOrder: z.array(z.string()),
                    columnsVisibility: z.record(z.string(), z.boolean()),
                    columnsWidth: z.record(z.string(), z.number()),
                  }),
                  z.null(),
                ])
                .exactOptional(),
              selectedThemeTemplateId: z.union([z.string(), z.null()]).exactOptional(),
              workspaceId: z.string().exactOptional(),
              id: z.string().exactOptional(),
            }),
            z.object({
              version: z.enum(['3', '4', '5']),
              name: z.string(),
              events: z.null(),
              groups: z.array(
                z.object({
                  id: z.string(),
                  title: z.string(),
                  graphCoordinates: z.object({ x: z.number(), y: z.number() }),
                  blocks: z.array(
                    z.union([
                      StartSchema,
                      z.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      z.union([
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
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('choice input'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              content: z.any().exactOptional(),
                              value: z.any().exactOptional(),
                              displayCondition: z.any().exactOptional(),
                            }),
                          ),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isMultipleChoice: z.boolean().exactOptional(),
                              buttonLabel: z.string().exactOptional(),
                              dynamicVariableId: z.string().exactOptional(),
                              isSearchable: z.boolean().exactOptional(),
                              searchInputPlaceholder: z.string().exactOptional(),
                              areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('file input'),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isRequired: z.boolean().exactOptional(),
                              isMultipleAllowed: z.boolean().exactOptional(),
                              labels: z
                                .object({
                                  placeholder: z.any().exactOptional(),
                                  button: z.any().exactOptional(),
                                  clear: z.any().exactOptional(),
                                  skip: z.any().exactOptional(),
                                  success: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              allowedFileTypes: z
                                .object({
                                  isEnabled: z.any().exactOptional(),
                                  types: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              capture: z.enum(['environment', 'user']).exactOptional(),
                              sizeLimit: z.number().exactOptional(),
                              visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('picture choice input'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              pictureSrc: z.any().exactOptional(),
                              title: z.any().exactOptional(),
                              description: z.any().exactOptional(),
                              value: z.any().exactOptional(),
                              displayCondition: z.any().exactOptional(),
                            }),
                          ),
                          options: z
                            .object({
                              variableId: z.string().exactOptional(),
                              isMultipleChoice: z.boolean().exactOptional(),
                              isSearchable: z.boolean().exactOptional(),
                              buttonLabel: z.string().exactOptional(),
                              searchInputPlaceholder: z.string().exactOptional(),
                              dynamicItems: z
                                .object({
                                  isEnabled: z.any().exactOptional(),
                                  titlesVariableId: z.any().exactOptional(),
                                  descriptionsVariableId: z.any().exactOptional(),
                                  pictureSrcsVariableId: z.any().exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      ]),
                      z.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Condition'),
                          items: z.array(
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              content: z.any().exactOptional(),
                            }),
                          ),
                          options: z.any().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('AB test'),
                          items: z.tuple([
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              path: z.any().exactOptional(),
                            }),
                            z.object({
                              id: z.any().exactOptional(),
                              blockId: z.any().exactOptional(),
                              outgoingEdgeId: z.any().exactOptional(),
                              path: z.any().exactOptional(),
                            }),
                          ]),
                          options: z
                            .object({ aPercent: z.number().min(0).max(100).exactOptional() })
                            .exactOptional(),
                        }),
                      ]),
                      z.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Google Sheets'),
                          options: z
                            .union([
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                referenceCell: z.any().exactOptional(),
                                filter: z.any().exactOptional(),
                                cellsToExtract: z.any().exactOptional(),
                                totalRowsToExtract: z.any().exactOptional(),
                              }),
                              InsertARowSchema,
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                                cellsToUpsert: z.any().exactOptional(),
                                referenceCell: z.any().exactOptional(),
                                filter: z.any().exactOptional(),
                              }),
                              z.object({
                                credentialsId: z.any().exactOptional(),
                                sheetId: z.any().exactOptional(),
                                spreadsheetId: z.any().exactOptional(),
                                action: z.any().exactOptional(),
                              }),
                            ])
                            .exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Make.com'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Pabbly'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z
                            .literal('Webhook')
                            .meta({ description: 'Legacy name for HTTP Request block' }),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                        z.object({
                          id: z.string(),
                          outgoingEdgeId: z.string().exactOptional(),
                          type: z.literal('Zapier'),
                          options: z
                            .object({
                              variablesForTest: z.array(z.any()).exactOptional(),
                              responseVariableMapping: z.array(z.any()).exactOptional(),
                              isCustomBody: z.boolean().exactOptional(),
                              isExecutedOnClient: z.boolean().exactOptional(),
                              webhook: z
                                .object({
                                  id: z.any().exactOptional(),
                                  queryParams: z.any().exactOptional(),
                                  headers: z.any().exactOptional(),
                                  method: z.any().exactOptional(),
                                  url: z.any().exactOptional(),
                                  body: z.any().exactOptional(),
                                })
                                .exactOptional(),
                              timeout: z.number().min(1).max(120).exactOptional(),
                              proxyCredentialsId: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          webhookId: z.string().exactOptional(),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: z.array(
                z.object({
                  id: z.string(),
                  from: z.union([
                    z.object({
                      blockId: z.string(),
                      itemId: z.string().exactOptional(),
                      pathId: z.string().exactOptional(),
                    }),
                    z.object({ eventId: z.string() }),
                  ]),
                  to: z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
                }),
              ),
              variables: z.array(
                z.object({
                  id: z.string(),
                  name: z.string(),
                  isSessionVariable: z.boolean().exactOptional(),
                  value: z
                    .union([
                      z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              ),
              theme: z.object({
                general: z
                  .object({
                    font: z
                      .union([
                        z.string(),
                        z.union([
                          GoogleSchema,
                          z.object({
                            type: z.literal('Custom'),
                            family: z.string().exactOptional(),
                            css: z.string().exactOptional(),
                            url: z
                              .string()
                              .meta({ description: 'Deprecated, use `css` instead' })
                              .exactOptional(),
                          }),
                        ]),
                      ])
                      .exactOptional(),
                    background: z
                      .object({
                        type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                        content: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    progressBar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        color: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        placement: z.enum(['Top', 'Bottom']).exactOptional(),
                        thickness: z.number().exactOptional(),
                        position: z.enum(['fixed', 'absolute']).exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                chat: z
                  .object({
                    container: z
                      .object({
                        maxWidth: z.string().exactOptional(),
                        maxHeight: z.string().exactOptional(),
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    hostAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    guestAvatar: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        url: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    hostBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    guestBubbles: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    buttons: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    inputs: z
                      .object({
                        backgroundColor: z.string().exactOptional(),
                        color: z.string().exactOptional(),
                        blur: z.number().exactOptional(),
                        opacity: z.number().min(0).max(1).exactOptional(),
                        shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                        border: z
                          .object({
                            thickness: z.number().exactOptional(),
                            color: z.string().exactOptional(),
                            roundeness: z
                              .enum(['none', 'medium', 'large', 'custom'])
                              .exactOptional(),
                            customRoundeness: z.number().exactOptional(),
                            opacity: z.number().min(0).max(1).exactOptional(),
                          })
                          .exactOptional(),
                        placeholderColor: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    roundness: z
                      .enum(['none', 'medium', 'large'])
                      .meta({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      })
                      .exactOptional(),
                    buttonsInput: z
                      .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
                customCss: z.string().exactOptional(),
              }),
              settings: z.object({
                general: z
                  .object({
                    isBrandingEnabled: z.boolean().exactOptional(),
                    isTypingEmulationEnabled: z.boolean().exactOptional(),
                    isInputPrefillEnabled: z.boolean().exactOptional(),
                    isHideQueryParamsEnabled: z.boolean().exactOptional(),
                    isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                    rememberUser: z
                      .object({
                        isEnabled: z.boolean().exactOptional(),
                        storage: z.enum(['session', 'local']).exactOptional(),
                      })
                      .exactOptional(),
                    systemMessages: z
                      .object({
                        invalidMessage: z.string().exactOptional(),
                        botClosed: z.string().exactOptional(),
                        networkErrorTitle: z.string().exactOptional(),
                        networkErrorMessage: z.string().exactOptional(),
                        popupBlockedTitle: z.string().exactOptional(),
                        popupBlockedDescription: z.string().exactOptional(),
                        popupBlockedButtonLabel: z.string().exactOptional(),
                        fileUploadError: z.string().exactOptional(),
                        fileUploadSizeError: z.string().exactOptional(),
                        whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                typingEmulation: z
                  .object({
                    enabled: z.boolean().exactOptional(),
                    speed: z.number().exactOptional(),
                    maxDelay: z.number().exactOptional(),
                    delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                    isDisabledOnFirstMessage: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    imageUrl: z.string().exactOptional(),
                    favIconUrl: z.string().exactOptional(),
                    customHeadCode: z.string().exactOptional(),
                    googleTagManagerId: z.string().exactOptional(),
                    allowIndexing: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                whatsApp: z
                  .object({
                    isEnabled: z.boolean().exactOptional(),
                    startCondition: z
                      .object({
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                        comparisons: z.array(
                          z.object({
                            id: z.string(),
                            comparisonOperator: z
                              .enum([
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
                              ])
                              .exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        ),
                      })
                      .exactOptional(),
                    sessionExpiryTimeout: z
                      .number()
                      .min(0.01)
                      .max(48)
                      .meta({ description: 'Expiration delay in hours after latest interaction' })
                      .exactOptional(),
                    errorAndMarketingStatusWebhookForwardUrl: z.url().exactOptional(),
                    isWebhookForwardingEnabled: z.boolean().exactOptional(),
                    webhookForwardingEventTypes: z
                      .array(z.enum(['all', 'errorStatuses', 'marketingStatuses']))
                      .exactOptional(),
                  })
                  .exactOptional(),
                publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
                security: z
                  .object({ allowedOrigins: z.array(z.string()).exactOptional() })
                  .exactOptional(),
              }),
              icon: z.union([z.string(), z.null()]),
              folderId: z.union([z.string(), z.null()]),
              resultsTablePreferences: z
                .union([
                  z.object({
                    columnsOrder: z.array(z.string()),
                    columnsVisibility: z.record(z.string(), z.boolean()),
                    columnsWidth: z.record(z.string(), z.number()),
                  }),
                  z.null(),
                ])
                .exactOptional(),
              selectedThemeTemplateId: z.union([z.string(), z.null()]).exactOptional(),
              workspaceId: z.string().exactOptional(),
              id: z.string().exactOptional(),
            }),
          ])
          .exactOptional(),
        templateSlug: z.string().exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        fromTemplate: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks',
    describeRoute({
      operationId: 'httpRequest-listHttpRequestBlocks',
      summary: 'List HTTP request blocks',
      description: 'Returns a list of all the HTTP request blocks that you can subscribe to.',
      tags: ['HTTP request'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  webhookBlocks: z.array(
                    z.object({
                      id: z.string(),
                      type: z.enum(['Webhook', 'Zapier', 'Make.com', 'Pabbly']),
                      label: z.string(),
                      url: z.string().exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    describeRoute({
      operationId: 'httpRequest-getResultExample',
      summary: 'Get result example',
      description:
        'Returns "fake" result for http request block to help you anticipate how the webhook will behave.',
      tags: ['HTTP request'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  resultExample: z
                    .record(z.string(), z.any())
                    .meta({ description: 'Can contain any fields.' }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    describeRoute({
      operationId: 'httpRequest-subscribeHttpRequest',
      summary: 'Subscribe to HTTP request block',
      tags: ['HTTP request'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ id: z.string(), url: z.union([z.string(), z.null()]) })),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    validator('json', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    describeRoute({
      operationId: 'httpRequest-unsubscribeHttpRequest',
      summary: 'Unsubscribe from HTTP request block',
      tags: ['HTTP request'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ id: z.string(), url: z.union([z.string(), z.null()]) })),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    describeRoute({
      operationId: 'results-getResults',
      summary: 'List results ordered by descending creation date',
      tags: ['Results'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  results: z.array(
                    z.object({
                      id: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                      typebotId: z.string(),
                      variables: z.array(
                        z.object({
                          id: z.string(),
                          name: z.string(),
                          isSessionVariable: z.boolean().exactOptional(),
                          value: z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                        }),
                      ),
                      isCompleted: z.boolean(),
                      hasStarted: z.union([z.boolean(), z.null()]),
                      isArchived: z.union([z.boolean(), z.null()]),
                      lastChatSessionId: z.union([z.string(), z.null()]),
                      answers: z.array(
                        z.object({
                          blockId: z.string(),
                          content: z.string(),
                          attachedFileUrls: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                  nextCursor: z.union([z.number(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(500),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeFilter: z
          .enum([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ])
          .default('last7Days')
          .exactOptional(),
        timeZone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId/results',
    describeRoute({
      operationId: 'results-deleteResults',
      summary: 'Delete results',
      tags: ['Results'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.union([z.any(), z.any()])) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'json',
      z.object({
        resultIds: z
          .string()
          .meta({
            description:
              'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId',
    describeRoute({
      operationId: 'results-getResult',
      summary: 'Get result by id',
      tags: ['Results'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  result: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    typebotId: z.string(),
                    variables: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        isSessionVariable: z.boolean().exactOptional(),
                        value: z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
                      }),
                    ),
                    isCompleted: z.boolean(),
                    hasStarted: z.union([z.boolean(), z.null()]),
                    isArchived: z.union([z.boolean(), z.null()]),
                    lastChatSessionId: z.union([z.string(), z.null()]),
                    answers: z.array(
                      z.object({
                        blockId: z.string(),
                        content: z.string(),
                        attachedFileUrls: z.array(z.string()).exactOptional(),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        resultId: z
          .string()
          .meta({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/transcript',
    describeRoute({
      operationId: 'results-getResultTranscript',
      summary: 'Get result transcript',
      tags: ['Results'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  transcript: z.array(
                    z.object({
                      role: z.enum(['bot', 'user']),
                      type: z.enum(['text', 'image', 'video', 'audio']),
                      text: z.string().exactOptional(),
                      image: z.string().exactOptional(),
                      video: z.string().exactOptional(),
                      audio: z.string().exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        resultId: z
          .string()
          .meta({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/logs',
    describeRoute({
      operationId: 'results-getResultLogs',
      summary: 'List result logs',
      tags: ['Results'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  logs: z.array(
                    z.object({
                      id: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                      resultId: z.string(),
                      status: z.string(),
                      description: z.string(),
                      details: z.union([z.string(), z.null()]),
                      context: z.union([z.string(), z.null()]),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        resultId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/themeTemplates',
    describeRoute({
      operationId: 'theme-listThemeTemplates',
      summary: 'List theme templates',
      tags: ['Theme template'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  themeTemplates: z.array(
                    z.object({
                      id: z.string(),
                      name: z.string(),
                      theme: z.object({
                        general: z
                          .object({
                            font: z
                              .union([
                                z.string(),
                                z.union([
                                  GoogleSchema,
                                  z.object({
                                    type: z.literal('Custom'),
                                    family: z.string().exactOptional(),
                                    css: z.string().exactOptional(),
                                    url: z
                                      .string()
                                      .meta({ description: 'Deprecated, use `css` instead' })
                                      .exactOptional(),
                                  }),
                                ]),
                              ])
                              .exactOptional(),
                            background: z
                              .object({
                                type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                                content: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            progressBar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                color: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                placement: z.enum(['Top', 'Bottom']).exactOptional(),
                                thickness: z.number().exactOptional(),
                                position: z.enum(['fixed', 'absolute']).exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        chat: z
                          .object({
                            container: z
                              .object({
                                maxWidth: z.string().exactOptional(),
                                maxHeight: z.string().exactOptional(),
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            hostAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            guestAvatar: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                url: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            hostBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            guestBubbles: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            buttons: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            inputs: z
                              .object({
                                backgroundColor: z.string().exactOptional(),
                                color: z.string().exactOptional(),
                                blur: z.number().exactOptional(),
                                opacity: z.number().min(0).max(1).exactOptional(),
                                shadow: z
                                  .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                  .exactOptional(),
                                border: z
                                  .object({
                                    thickness: z.number().exactOptional(),
                                    color: z.string().exactOptional(),
                                    roundeness: z
                                      .enum(['none', 'medium', 'large', 'custom'])
                                      .exactOptional(),
                                    customRoundeness: z.number().exactOptional(),
                                    opacity: z.number().min(0).max(1).exactOptional(),
                                  })
                                  .exactOptional(),
                                placeholderColor: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            roundness: z
                              .enum(['none', 'medium', 'large'])
                              .meta({
                                description:
                                  'Deprecated, use `container.border.roundeness` instead',
                              })
                              .exactOptional(),
                            buttonsInput: z
                              .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        customCss: z.string().exactOptional(),
                      }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    describeRoute({
      operationId: 'theme-saveThemeTemplate',
      summary: 'Save theme template',
      tags: ['Theme template'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  themeTemplate: z.object({
                    id: z.string(),
                    name: z.string(),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    workspaceId: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ themeTemplateId: z.string() })),
    validator(
      'json',
      z.object({
        workspaceId: z.string(),
        name: z.string(),
        theme: z.object({
          general: z
            .object({
              font: z
                .union([
                  z.string(),
                  z.union([
                    GoogleSchema,
                    z.object({
                      type: z.literal('Custom'),
                      family: z.string().exactOptional(),
                      css: z.string().exactOptional(),
                      url: z
                        .string()
                        .meta({ description: 'Deprecated, use `css` instead' })
                        .exactOptional(),
                    }),
                  ]),
                ])
                .exactOptional(),
              background: z
                .object({
                  type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                  content: z.string().exactOptional(),
                })
                .exactOptional(),
              progressBar: z
                .object({
                  isEnabled: z.boolean().exactOptional(),
                  color: z.string().exactOptional(),
                  backgroundColor: z.string().exactOptional(),
                  placement: z.enum(['Top', 'Bottom']).exactOptional(),
                  thickness: z.number().exactOptional(),
                  position: z.enum(['fixed', 'absolute']).exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          chat: z
            .object({
              container: z
                .object({
                  maxWidth: z.string().exactOptional(),
                  maxHeight: z.string().exactOptional(),
                  backgroundColor: z.string().exactOptional(),
                  color: z.string().exactOptional(),
                  blur: z.number().exactOptional(),
                  opacity: z.number().min(0).max(1).exactOptional(),
                  shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                  border: z
                    .object({
                      thickness: z.number().exactOptional(),
                      color: z.string().exactOptional(),
                      roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                      customRoundeness: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              hostAvatar: z
                .object({ isEnabled: z.boolean().exactOptional(), url: z.string().exactOptional() })
                .exactOptional(),
              guestAvatar: z
                .object({ isEnabled: z.boolean().exactOptional(), url: z.string().exactOptional() })
                .exactOptional(),
              hostBubbles: z
                .object({
                  backgroundColor: z.string().exactOptional(),
                  color: z.string().exactOptional(),
                  blur: z.number().exactOptional(),
                  opacity: z.number().min(0).max(1).exactOptional(),
                  shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                  border: z
                    .object({
                      thickness: z.number().exactOptional(),
                      color: z.string().exactOptional(),
                      roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                      customRoundeness: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              guestBubbles: z
                .object({
                  backgroundColor: z.string().exactOptional(),
                  color: z.string().exactOptional(),
                  blur: z.number().exactOptional(),
                  opacity: z.number().min(0).max(1).exactOptional(),
                  shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                  border: z
                    .object({
                      thickness: z.number().exactOptional(),
                      color: z.string().exactOptional(),
                      roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                      customRoundeness: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              buttons: z
                .object({
                  backgroundColor: z.string().exactOptional(),
                  color: z.string().exactOptional(),
                  blur: z.number().exactOptional(),
                  opacity: z.number().min(0).max(1).exactOptional(),
                  shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                  border: z
                    .object({
                      thickness: z.number().exactOptional(),
                      color: z.string().exactOptional(),
                      roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                      customRoundeness: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              inputs: z
                .object({
                  backgroundColor: z.string().exactOptional(),
                  color: z.string().exactOptional(),
                  blur: z.number().exactOptional(),
                  opacity: z.number().min(0).max(1).exactOptional(),
                  shadow: z.enum(['none', 'sm', 'md', 'lg', 'xl', '2xl']).exactOptional(),
                  border: z
                    .object({
                      thickness: z.number().exactOptional(),
                      color: z.string().exactOptional(),
                      roundeness: z.enum(['none', 'medium', 'large', 'custom']).exactOptional(),
                      customRoundeness: z.number().exactOptional(),
                      opacity: z.number().min(0).max(1).exactOptional(),
                    })
                    .exactOptional(),
                  placeholderColor: z.string().exactOptional(),
                })
                .exactOptional(),
              roundness: z
                .enum(['none', 'medium', 'large'])
                .meta({ description: 'Deprecated, use `container.border.roundeness` instead' })
                .exactOptional(),
              buttonsInput: z
                .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
          customCss: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/themeTemplates/:themeTemplateId',
    describeRoute({
      operationId: 'theme-deleteThemeTemplate',
      summary: 'Delete a theme template',
      tags: ['Theme template'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  themeTemplate: z.object({
                    id: z.string(),
                    name: z.string(),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    workspaceId: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ themeTemplateId: z.string() })),
    validator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    describeRoute({
      operationId: 'collaborators-getCollaborators',
      summary: 'Get collaborators',
      tags: ['Collaborators'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  collaborators: z.array(
                    z.object({
                      type: z.enum(['READ', 'WRITE', 'FULL_ACCESS']),
                      userId: z.string(),
                      typebotId: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                      updatedAt: z.iso.datetime({ offset: true }),
                      user: z.object({
                        name: z.union([z.string(), z.null()]),
                        image: z.union([z.string(), z.null()]),
                        email: z.union([z.string(), z.null()]),
                      }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains',
    describeRoute({
      operationId: 'customDomains-listCustomDomains',
      summary: 'List custom domains',
      tags: ['Custom domains'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  customDomains: z.array(
                    z.object({
                      name: z.any().exactOptional(),
                      createdAt: z.iso.datetime({ offset: true }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/custom-domains',
    describeRoute({
      operationId: 'customDomains-createCustomDomain',
      summary: 'Create custom domain',
      tags: ['Custom domains'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  customDomain: z.object({
                    name: z.any().exactOptional(),
                    createdAt: z.iso.datetime({ offset: true }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', z.object({ workspaceId: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    describeRoute({
      operationId: 'customDomains-deleteCustomDomain',
      summary: 'Delete custom domain',
      tags: ['Custom domains'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.object({ message: z.literal('success') })) },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    describeRoute({
      operationId: 'customDomains-verifyCustomDomain',
      summary: 'Verify domain config',
      tags: ['Custom domains'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z.enum([
                    'Valid Configuration',
                    'Invalid Configuration',
                    'Domain Not Found',
                    'Pending Verification',
                    'Unknown Error',
                  ]),
                  domainJson: z.object({
                    name: z.string(),
                    apexName: z.string(),
                    projectId: z.string(),
                    redirect: z.union([z.string(), z.null()]),
                    redirectStatusCode: z.union([z.number(), z.null()]),
                    gitBranch: z.union([z.string(), z.null()]),
                    updatedAt: z.union([z.number(), z.null()]),
                    createdAt: z.union([z.number(), z.null()]),
                    verified: z.boolean(),
                    verification: z
                      .array(
                        z.object({
                          type: z.string(),
                          domain: z.string(),
                          value: z.string(),
                          reason: z.string(),
                        }),
                      )
                      .exactOptional(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    describeRoute({
      operationId: 'whatsApp-subscribePreviewWebhook',
      summary: 'Subscribe webhook',
      tags: ['WhatsApp'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.number()) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ 'hub.challenge': z.string(), 'hub.verify_token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    describeRoute({
      operationId: 'whatsApp.previewWebhookProcedure',
      tags: ['WhatsApp'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.literal('Message received')) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'x-hub-signature-256': z.string().exactOptional() })),
    validator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    describeRoute({
      operationId: 'whatsApp-startWhatsAppPreview',
      summary: 'Start preview',
      tags: ['WhatsApp'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ typebotId: z.string() })),
    validator(
      'json',
      z.object({
        to: z.string().min(1),
        startFrom: z
          .union([
            z.object({ type: z.literal('group'), groupId: z.string() }),
            z.object({ type: z.literal('event'), eventId: z.string() }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    describeRoute({
      operationId: 'folders-getFolder',
      summary: 'Get folder',
      tags: ['Folder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  folder: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    name: z.string(),
                    parentFolderId: z.union([z.string(), z.null()]),
                    workspaceId: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ folderId: z.string() })),
    validator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    describeRoute({
      operationId: 'folders-deleteFolder',
      summary: 'Delete a folder',
      tags: ['Folder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  folder: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    name: z.string(),
                    parentFolderId: z.union([z.string(), z.null()]),
                    workspaceId: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ folderId: z.string() })),
    validator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    describeRoute({
      operationId: 'folders-updateFolder',
      summary: 'Update a folder',
      tags: ['Folder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  folder: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    name: z.string(),
                    parentFolderId: z.union([z.string(), z.null()]),
                    workspaceId: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ folderId: z.string() })),
    validator(
      'json',
      z.object({
        workspaceId: z.string(),
        folder: z.object({
          name: z.string().exactOptional(),
          parentFolderId: z.union([z.string(), z.null()]).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders',
    describeRoute({
      operationId: 'folders-listFolders',
      summary: 'List folders',
      tags: ['Folder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  folders: z.array(
                    z.object({
                      id: z.string(),
                      name: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      z.object({ workspaceId: z.string(), parentFolderId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    describeRoute({
      operationId: 'folders-createFolder',
      summary: 'Create a folder',
      tags: ['Folder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  folder: z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    updatedAt: z.iso.datetime({ offset: true }),
                    name: z.string(),
                    parentFolderId: z.union([z.string(), z.null()]),
                    workspaceId: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-z]+$/)
          .exactOptional(),
        folderName: z.string().exactOptional(),
        workspaceId: z.string(),
        parentFolderId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/me',
    describeRoute({
      operationId: 'user-update',
      tags: ['User'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string(),
                  name: z.union([z.string(), z.null()]),
                  email: z.string(),
                  image: z.union([z.string(), z.null()]),
                  company: z.union([z.string(), z.null()]),
                  createdAt: z.iso.datetime({ offset: true }),
                  lastActivityAt: z.iso.datetime({ offset: true }),
                  graphNavigation: z.union([z.enum(['MOUSE', 'TRACKPAD']), z.null()]),
                  preferredAppAppearance: z.union([z.string(), z.null()]),
                  displayedInAppNotifications: z.union([
                    z.record(z.string(), z.boolean()),
                    z.null(),
                  ]),
                  groupTitlesAutoGeneration: z.union([
                    z.object({
                      isEnabled: z.boolean().exactOptional(),
                      provider: z.string().exactOptional(),
                      credentialsId: z.string().exactOptional(),
                      model: z.string().exactOptional(),
                      prompt: z.string().exactOptional(),
                    }),
                    z.null(),
                  ]),
                  preferredLanguage: z.union([z.string(), z.null()]),
                  termsAcceptedAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      z.object({
        updates: z.object({
          onboardingCategories: z.array(z.string()).exactOptional(),
          displayedInAppNotifications: z
            .union([z.record(z.string(), z.boolean()), z.null()])
            .exactOptional(),
          groupTitlesAutoGeneration: z
            .union([
              z.object({
                isEnabled: z.boolean().exactOptional(),
                provider: z.string().exactOptional(),
                credentialsId: z.string().exactOptional(),
                model: z.string().exactOptional(),
                prompt: z.string().exactOptional(),
              }),
              z.null(),
            ])
            .exactOptional(),
          name: z.union([z.string(), z.null()]).exactOptional(),
          image: z.union([z.string(), z.null()]).exactOptional(),
          company: z.union([z.string(), z.null()]).exactOptional(),
          graphNavigation: z.union([z.enum(['MOUSE', 'TRACKPAD']), z.null()]).exactOptional(),
          preferredAppAppearance: z.union([z.string(), z.null()]).exactOptional(),
          preferredLanguage: z.union([z.string(), z.null()]).exactOptional(),
          referral: z.union([z.string(), z.null()]).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/api-tokens',
    describeRoute({
      operationId: 'user-listApiTokens',
      tags: ['User'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  apiTokens: z.array(
                    z.object({
                      id: z.string(),
                      name: z.string(),
                      createdAt: z.iso.datetime({ offset: true }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/me/api-tokens',
    describeRoute({
      operationId: 'user-createApiToken',
      tags: ['User'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  apiToken: z.object({
                    id: z.string(),
                    name: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    token: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    describeRoute({
      operationId: 'user-deleteApiToken',
      tags: ['User'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  apiToken: z.object({
                    id: z.string(),
                    name: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    token: z.string(),
                    ownerId: z.string(),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    describeRoute({
      operationId: 'chat.continueChatProcedure',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  lastMessageNewFormat: z
                    .string()
                    .meta({
                      description:
                        'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                    })
                    .exactOptional(),
                  messages: z.array(
                    z.intersection(
                      z.object({ id: z.string() }),
                      z.union([
                        z.object({
                          type: z.literal('text'),
                          content: z.union([
                            z.object({
                              type: z.literal('richText'),
                              richText: z.any().exactOptional(),
                            }),
                            z.object({ type: z.literal('markdown'), markdown: z.string() }),
                          ]),
                        }),
                        z.object({
                          type: z.literal('image'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            clickLink: z
                              .object({
                                url: z.string().exactOptional(),
                                alt: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('video'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            id: z.string().exactOptional(),
                            type: z
                              .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                              .exactOptional(),
                            height: z.any().exactOptional(),
                            aspectRatio: z.string().exactOptional(),
                            maxWidth: z.string().exactOptional(),
                            queryParamsStr: z.string().exactOptional(),
                            areControlsDisplayed: z.boolean().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('audio'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            height: z.any().exactOptional(),
                            waitForEvent: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                name: z.string().exactOptional(),
                                saveDataInVariableId: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('custom-embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            waitForEventFunction: z
                              .object({ args: z.record(z.string(), z.any()), content: z.string() })
                              .exactOptional(),
                            initFunction: z.object({
                              args: z.record(z.string(), z.any()),
                              content: z.string(),
                            }),
                          }),
                        }),
                      ]),
                    ),
                  ),
                  input: z
                    .intersection(
                      z.union([
                        z.union([
                          TextInputSchema,
                          ChoiceInputSchema,
                          EmailInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('number input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                min: z.any().exactOptional(),
                                max: z.any().exactOptional(),
                                step: z.any().exactOptional(),
                                locale: z
                                  .string()
                                  .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                  .exactOptional(),
                                style: z
                                  .enum(['decimal', 'currency', 'percent', 'unit'])
                                  .exactOptional(),
                                currency: z.string().exactOptional(),
                                unit: z
                                  .enum([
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
                                  ])
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('rating input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                buttonType: z
                                  .union([z.literal('Icons'), z.literal('Numbers')])
                                  .exactOptional(),
                                length: z.number().exactOptional(),
                                startsAt: z.any().exactOptional(),
                                labels: z
                                  .object({
                                    left: z.string().exactOptional(),
                                    right: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                customIcon: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    svg: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                isOneClickSubmitEnabled: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          FileInputSchema,
                          PictureChoiceInputSchema,
                          CardsSchema,
                        ]),
                        z.union([
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                content: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                dynamicVariableId: z.string().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('file input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isRequired: z.boolean().exactOptional(),
                                isMultipleAllowed: z.boolean().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                    clear: z.string().exactOptional(),
                                    skip: z.string().exactOptional(),
                                    success: z
                                      .object({
                                        single: z.string().exactOptional(),
                                        multiple: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                allowedFileTypes: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    types: z.array(z.string()).exactOptional(),
                                  })
                                  .exactOptional(),
                                capture: z.enum(['environment', 'user']).exactOptional(),
                                sizeLimit: z.number().exactOptional(),
                                visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('picture choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                pictureSrc: z.string().exactOptional(),
                                title: z.string().exactOptional(),
                                description: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                dynamicItems: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    titlesVariableId: z.string().exactOptional(),
                                    descriptionsVariableId: z.string().exactOptional(),
                                    pictureSrcsVariableId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        ]),
                      ]),
                      z.object({
                        prefilledValue: z.string().exactOptional(),
                        runtimeOptions: z
                          .object({
                            paymentIntentSecret: z.string(),
                            amountLabel: z.string(),
                            publicKey: z.string(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  clientSideActions: z
                    .array(
                      z.union([
                        z.object({
                          type: z.literal('scriptToExecute'),
                          scriptToExecute: z.object({
                            content: z.string(),
                            isUnsafe: z
                              .boolean()
                              .meta({
                                description:
                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                              })
                              .exactOptional(),
                            isCode: z.boolean().exactOptional(),
                            args: z.array(
                              z.object({
                                id: z.string(),
                                value: z
                                  .union([
                                    z.union([
                                      z.union([z.union([z.string(), z.number()]), z.boolean()]),
                                      z.array(z.union([z.string(), z.null()])),
                                    ]),
                                    z.null(),
                                  ])
                                  .exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('redirect'),
                          redirect: z.object({
                            url: z.string().exactOptional(),
                            isNewTab: z.boolean().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('chatwoot'),
                          chatwoot: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('googleAnalytics'),
                          googleAnalytics: z.object({
                            trackingId: z.string().exactOptional(),
                            category: z.string().exactOptional(),
                            action: z.string().exactOptional(),
                            label: z.string().exactOptional(),
                            value: z.any().exactOptional(),
                            sendTo: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('wait'),
                          wait: z.object({ secondsToWaitFor: z.number() }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('setVariable'),
                          setVariable: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('streamOpenAiChatCompletion'),
                          streamOpenAiChatCompletion: z.object({
                            messages: z.array(
                              z.object({
                                content: z.string().exactOptional(),
                                role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('httpRequestToExecute'),
                          httpRequestToExecute: z.object({
                            url: z.string(),
                            headers: z.record(z.string(), z.string()).exactOptional(),
                            body: z.any().exactOptional(),
                            method: z
                              .enum([
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ])
                              .exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('startPropsToInject'),
                          startPropsToInject: z.object({
                            googleAnalyticsId: z.string().exactOptional(),
                            pixelIds: z.array(z.string()).exactOptional(),
                            gtmId: z.string().exactOptional(),
                            customHeadCode: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('pixel'),
                          pixel: z.union([
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.any().exactOptional(),
                            }),
                            LeadSchema,
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.literal('Custom'),
                              name: z.string().exactOptional(),
                            }),
                          ]),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('stream'),
                          stream: z.literal(true),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('codeToExecute'),
                          codeToExecute: z.object({
                            args: z.record(z.string(), z.any()),
                            content: z.string(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('listenForWebhook'),
                          room: z.string(),
                          token: z.string(),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                      ]),
                    )
                    .meta({ description: 'Actions to execute on the client side' })
                    .exactOptional(),
                  logs: z
                    .array(
                      z.object({
                        status: z.string().exactOptional(),
                        description: z.string(),
                        details: z.string().exactOptional(),
                        context: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: 'Logs that were saved during the last execution' })
                    .exactOptional(),
                  dynamicTheme: z
                    .object({
                      hostAvatarUrl: z.string().exactOptional(),
                      guestAvatarUrl: z.string().exactOptional(),
                      backgroundUrl: z.string().exactOptional(),
                    })
                    .meta({
                      description:
                        'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                    })
                    .exactOptional(),
                  progress: z
                    .number()
                    .meta({
                      description:
                        'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        sessionId: z
          .string()
          .meta({
            description: 'The session ID you got from the [startChat](./start-chat) response.',
          }),
      }),
    ),
    validator(
      'json',
      z.object({
        message: z
          .union([
            z.union([
              z.object({
                type: z.literal('text'),
                text: z.string(),
                metadata: z.object({ replyId: z.string().exactOptional() }).exactOptional(),
                attachedFileUrls: z
                  .array(z.string())
                  .meta({
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  })
                  .exactOptional(),
              }),
              z
                .object({ type: z.literal('audio'), url: z.string() })
                .meta({
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                }),
              z.object({ type: z.literal('command'), command: z.string() }),
            ]),
            z.null(),
          ])
          .exactOptional(),
        textBubbleContentFormat: z
          .enum(['richText', 'markdown'])
          .default('richText')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/preview/startChat',
    describeRoute({
      operationId: 'chat.startChatPreviewProcedure',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  previewWebhookRoom: z
                    .string()
                    .meta({
                      description: 'Webhook channel for a preview, independent of its session ID.',
                    })
                    .exactOptional(),
                  sessionId: z
                    .string()
                    .meta({ description: 'To save and use for /continueChat requests.' }),
                  typebot: z.object({
                    id: z.string(),
                    version: z.union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])]),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    settings: z.object({
                      general: z
                        .object({
                          isBrandingEnabled: z.boolean().exactOptional(),
                          isTypingEmulationEnabled: z.boolean().exactOptional(),
                          isInputPrefillEnabled: z.boolean().exactOptional(),
                          isHideQueryParamsEnabled: z.boolean().exactOptional(),
                          isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                          rememberUser: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              storage: z.enum(['session', 'local']).exactOptional(),
                            })
                            .exactOptional(),
                          systemMessages: z
                            .object({
                              invalidMessage: z.string().exactOptional(),
                              botClosed: z.string().exactOptional(),
                              networkErrorTitle: z.string().exactOptional(),
                              networkErrorMessage: z.string().exactOptional(),
                              popupBlockedTitle: z.string().exactOptional(),
                              popupBlockedDescription: z.string().exactOptional(),
                              popupBlockedButtonLabel: z.string().exactOptional(),
                              fileUploadError: z.string().exactOptional(),
                              fileUploadSizeError: z.string().exactOptional(),
                              whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      typingEmulation: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          speed: z.number().exactOptional(),
                          maxDelay: z.number().exactOptional(),
                          delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                          isDisabledOnFirstMessage: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    publishedAt: z.iso.datetime({ offset: true }).exactOptional(),
                  }),
                  lastMessageNewFormat: z
                    .string()
                    .meta({
                      description:
                        'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                    })
                    .exactOptional(),
                  messages: z.array(
                    z.intersection(
                      z.object({ id: z.string() }),
                      z.union([
                        z.object({
                          type: z.literal('text'),
                          content: z.union([
                            z.object({
                              type: z.literal('richText'),
                              richText: z.any().exactOptional(),
                            }),
                            z.object({ type: z.literal('markdown'), markdown: z.string() }),
                          ]),
                        }),
                        z.object({
                          type: z.literal('image'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            clickLink: z
                              .object({
                                url: z.string().exactOptional(),
                                alt: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('video'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            id: z.string().exactOptional(),
                            type: z
                              .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                              .exactOptional(),
                            height: z.any().exactOptional(),
                            aspectRatio: z.string().exactOptional(),
                            maxWidth: z.string().exactOptional(),
                            queryParamsStr: z.string().exactOptional(),
                            areControlsDisplayed: z.boolean().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('audio'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            height: z.any().exactOptional(),
                            waitForEvent: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                name: z.string().exactOptional(),
                                saveDataInVariableId: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('custom-embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            waitForEventFunction: z
                              .object({ args: z.record(z.string(), z.any()), content: z.string() })
                              .exactOptional(),
                            initFunction: z.object({
                              args: z.record(z.string(), z.any()),
                              content: z.string(),
                            }),
                          }),
                        }),
                      ]),
                    ),
                  ),
                  input: z
                    .intersection(
                      z.union([
                        z.union([
                          TextInputSchema,
                          ChoiceInputSchema,
                          EmailInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('number input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                min: z.any().exactOptional(),
                                max: z.any().exactOptional(),
                                step: z.any().exactOptional(),
                                locale: z
                                  .string()
                                  .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                  .exactOptional(),
                                style: z
                                  .enum(['decimal', 'currency', 'percent', 'unit'])
                                  .exactOptional(),
                                currency: z.string().exactOptional(),
                                unit: z
                                  .enum([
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
                                  ])
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('rating input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                buttonType: z
                                  .union([z.literal('Icons'), z.literal('Numbers')])
                                  .exactOptional(),
                                length: z.number().exactOptional(),
                                startsAt: z.any().exactOptional(),
                                labels: z
                                  .object({
                                    left: z.string().exactOptional(),
                                    right: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                customIcon: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    svg: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                isOneClickSubmitEnabled: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          FileInputSchema,
                          PictureChoiceInputSchema,
                          CardsSchema,
                        ]),
                        z.union([
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                content: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                dynamicVariableId: z.string().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('file input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isRequired: z.boolean().exactOptional(),
                                isMultipleAllowed: z.boolean().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                    clear: z.string().exactOptional(),
                                    skip: z.string().exactOptional(),
                                    success: z
                                      .object({
                                        single: z.string().exactOptional(),
                                        multiple: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                allowedFileTypes: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    types: z.array(z.string()).exactOptional(),
                                  })
                                  .exactOptional(),
                                capture: z.enum(['environment', 'user']).exactOptional(),
                                sizeLimit: z.number().exactOptional(),
                                visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('picture choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                pictureSrc: z.string().exactOptional(),
                                title: z.string().exactOptional(),
                                description: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                dynamicItems: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    titlesVariableId: z.string().exactOptional(),
                                    descriptionsVariableId: z.string().exactOptional(),
                                    pictureSrcsVariableId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        ]),
                      ]),
                      z.object({
                        prefilledValue: z.string().exactOptional(),
                        runtimeOptions: z
                          .object({
                            paymentIntentSecret: z.string(),
                            amountLabel: z.string(),
                            publicKey: z.string(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  clientSideActions: z
                    .array(
                      z.union([
                        z.object({
                          type: z.literal('scriptToExecute'),
                          scriptToExecute: z.object({
                            content: z.string(),
                            isUnsafe: z
                              .boolean()
                              .meta({
                                description:
                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                              })
                              .exactOptional(),
                            isCode: z.boolean().exactOptional(),
                            args: z.array(
                              z.object({
                                id: z.string(),
                                value: z
                                  .union([
                                    z.union([
                                      z.union([z.union([z.string(), z.number()]), z.boolean()]),
                                      z.array(z.union([z.string(), z.null()])),
                                    ]),
                                    z.null(),
                                  ])
                                  .exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('redirect'),
                          redirect: z.object({
                            url: z.string().exactOptional(),
                            isNewTab: z.boolean().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('chatwoot'),
                          chatwoot: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('googleAnalytics'),
                          googleAnalytics: z.object({
                            trackingId: z.string().exactOptional(),
                            category: z.string().exactOptional(),
                            action: z.string().exactOptional(),
                            label: z.string().exactOptional(),
                            value: z.any().exactOptional(),
                            sendTo: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('wait'),
                          wait: z.object({ secondsToWaitFor: z.number() }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('setVariable'),
                          setVariable: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('streamOpenAiChatCompletion'),
                          streamOpenAiChatCompletion: z.object({
                            messages: z.array(
                              z.object({
                                content: z.string().exactOptional(),
                                role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('httpRequestToExecute'),
                          httpRequestToExecute: z.object({
                            url: z.string(),
                            headers: z.record(z.string(), z.string()).exactOptional(),
                            body: z.any().exactOptional(),
                            method: z
                              .enum([
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ])
                              .exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('startPropsToInject'),
                          startPropsToInject: z.object({
                            googleAnalyticsId: z.string().exactOptional(),
                            pixelIds: z.array(z.string()).exactOptional(),
                            gtmId: z.string().exactOptional(),
                            customHeadCode: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('pixel'),
                          pixel: z.union([
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.any().exactOptional(),
                            }),
                            LeadSchema,
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.literal('Custom'),
                              name: z.string().exactOptional(),
                            }),
                          ]),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('stream'),
                          stream: z.literal(true),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('codeToExecute'),
                          codeToExecute: z.object({
                            args: z.record(z.string(), z.any()),
                            content: z.string(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('listenForWebhook'),
                          room: z.string(),
                          token: z.string(),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                      ]),
                    )
                    .meta({ description: 'Actions to execute on the client side' })
                    .exactOptional(),
                  logs: z
                    .array(
                      z.object({
                        status: z.string().exactOptional(),
                        description: z.string(),
                        details: z.string().exactOptional(),
                        context: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: 'Logs that were saved during the last execution' })
                    .exactOptional(),
                  dynamicTheme: z
                    .object({
                      hostAvatarUrl: z.string().exactOptional(),
                      guestAvatarUrl: z.string().exactOptional(),
                      backgroundUrl: z.string().exactOptional(),
                    })
                    .meta({
                      description:
                        'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                    })
                    .exactOptional(),
                  progress: z
                    .number()
                    .meta({
                      description:
                        'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    validator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({
            description:
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
          })
          .exactOptional(),
        startFrom: z
          .union([
            z.object({ type: z.literal('group'), groupId: z.string() }),
            z.object({ type: z.literal('event'), eventId: z.string() }),
          ])
          .exactOptional(),
        message: z
          .union([
            z.object({
              type: z.literal('text'),
              text: z.string(),
              metadata: z.object({ replyId: z.string().exactOptional() }).exactOptional(),
              attachedFileUrls: z
                .array(z.string())
                .meta({
                  description:
                    'Can only be provided if current input block is a text input block that allows attachments',
                })
                .exactOptional(),
            }),
            z
              .object({ type: z.literal('audio'), url: z.string() })
              .meta({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
            z.object({ type: z.literal('command'), command: z.string() }),
          ])
          .meta({
            description:
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
          })
          .exactOptional(),
        isStreamEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          })
          .exactOptional(),
        isOnlyRegistering: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          })
          .exactOptional(),
        prefilledVariables: z
          .record(z.string(), z.any())
          .meta({
            description:
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
          })
          .exactOptional(),
        isProgressBarEnabled: z
          .boolean()
          .meta({
            description: 'Override whether progress tracking is enabled for this preview session.',
          })
          .exactOptional(),
        textBubbleContentFormat: z
          .enum(['richText', 'markdown'])
          .default('richText')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:templateSlug/preview/startChat',
    describeRoute({
      operationId: 'chat.startTemplatePreviewChatProcedure',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  previewWebhookRoom: z
                    .string()
                    .meta({
                      description: 'Webhook channel for a preview, independent of its session ID.',
                    })
                    .exactOptional(),
                  sessionId: z
                    .string()
                    .meta({ description: 'To save and use for /continueChat requests.' }),
                  typebot: z.object({
                    id: z.string(),
                    version: z.union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])]),
                    theme: z.object({
                      general: z
                        .object({
                          font: z
                            .union([
                              z.string(),
                              z.union([
                                GoogleSchema,
                                z.object({
                                  type: z.literal('Custom'),
                                  family: z.string().exactOptional(),
                                  css: z.string().exactOptional(),
                                  url: z
                                    .string()
                                    .meta({ description: 'Deprecated, use `css` instead' })
                                    .exactOptional(),
                                }),
                              ]),
                            ])
                            .exactOptional(),
                          background: z
                            .object({
                              type: z.enum(['Color', 'Image', 'None']).exactOptional(),
                              content: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          progressBar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              color: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              placement: z.enum(['Top', 'Bottom']).exactOptional(),
                              thickness: z.number().exactOptional(),
                              position: z.enum(['fixed', 'absolute']).exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      chat: z
                        .object({
                          container: z
                            .object({
                              maxWidth: z.string().exactOptional(),
                              maxHeight: z.string().exactOptional(),
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          hostAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          guestAvatar: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              url: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          hostBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          guestBubbles: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          buttons: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          inputs: z
                            .object({
                              backgroundColor: z.string().exactOptional(),
                              color: z.string().exactOptional(),
                              blur: z.number().exactOptional(),
                              opacity: z.number().min(0).max(1).exactOptional(),
                              shadow: z
                                .enum(['none', 'sm', 'md', 'lg', 'xl', '2xl'])
                                .exactOptional(),
                              border: z
                                .object({
                                  thickness: z.number().exactOptional(),
                                  color: z.string().exactOptional(),
                                  roundeness: z
                                    .enum(['none', 'medium', 'large', 'custom'])
                                    .exactOptional(),
                                  customRoundeness: z.number().exactOptional(),
                                  opacity: z.number().min(0).max(1).exactOptional(),
                                })
                                .exactOptional(),
                              placeholderColor: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          roundness: z
                            .enum(['none', 'medium', 'large'])
                            .meta({
                              description: 'Deprecated, use `container.border.roundeness` instead',
                            })
                            .exactOptional(),
                          buttonsInput: z
                            .object({ layout: z.enum(['wrap', 'vertical']).exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      customCss: z.string().exactOptional(),
                    }),
                    settings: z.object({
                      general: z
                        .object({
                          isBrandingEnabled: z.boolean().exactOptional(),
                          isTypingEmulationEnabled: z.boolean().exactOptional(),
                          isInputPrefillEnabled: z.boolean().exactOptional(),
                          isHideQueryParamsEnabled: z.boolean().exactOptional(),
                          isNewResultOnRefreshEnabled: z.boolean().exactOptional(),
                          rememberUser: z
                            .object({
                              isEnabled: z.boolean().exactOptional(),
                              storage: z.enum(['session', 'local']).exactOptional(),
                            })
                            .exactOptional(),
                          systemMessages: z
                            .object({
                              invalidMessage: z.string().exactOptional(),
                              botClosed: z.string().exactOptional(),
                              networkErrorTitle: z.string().exactOptional(),
                              networkErrorMessage: z.string().exactOptional(),
                              popupBlockedTitle: z.string().exactOptional(),
                              popupBlockedDescription: z.string().exactOptional(),
                              popupBlockedButtonLabel: z.string().exactOptional(),
                              fileUploadError: z.string().exactOptional(),
                              fileUploadSizeError: z.string().exactOptional(),
                              whatsAppPictureChoiceSelectLabel: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      typingEmulation: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          speed: z.number().exactOptional(),
                          maxDelay: z.number().exactOptional(),
                          delayBetweenBubbles: z.number().min(0).max(5).exactOptional(),
                          isDisabledOnFirstMessage: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    publishedAt: z.iso.datetime({ offset: true }).exactOptional(),
                  }),
                  lastMessageNewFormat: z
                    .string()
                    .meta({
                      description:
                        'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                    })
                    .exactOptional(),
                  messages: z.array(
                    z.intersection(
                      z.object({ id: z.string() }),
                      z.union([
                        z.object({
                          type: z.literal('text'),
                          content: z.union([
                            z.object({
                              type: z.literal('richText'),
                              richText: z.any().exactOptional(),
                            }),
                            z.object({ type: z.literal('markdown'), markdown: z.string() }),
                          ]),
                        }),
                        z.object({
                          type: z.literal('image'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            clickLink: z
                              .object({
                                url: z.string().exactOptional(),
                                alt: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('video'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            id: z.string().exactOptional(),
                            type: z
                              .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                              .exactOptional(),
                            height: z.any().exactOptional(),
                            aspectRatio: z.string().exactOptional(),
                            maxWidth: z.string().exactOptional(),
                            queryParamsStr: z.string().exactOptional(),
                            areControlsDisplayed: z.boolean().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('audio'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            isAutoplayEnabled: z.boolean().exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            height: z.any().exactOptional(),
                            waitForEvent: z
                              .object({
                                isEnabled: z.boolean().exactOptional(),
                                name: z.string().exactOptional(),
                                saveDataInVariableId: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        }),
                        z.object({
                          type: z.literal('custom-embed'),
                          content: z.object({
                            url: z.string().exactOptional(),
                            waitForEventFunction: z
                              .object({ args: z.record(z.string(), z.any()), content: z.string() })
                              .exactOptional(),
                            initFunction: z.object({
                              args: z.record(z.string(), z.any()),
                              content: z.string(),
                            }),
                          }),
                        }),
                      ]),
                    ),
                  ),
                  input: z
                    .intersection(
                      z.union([
                        z.union([
                          TextInputSchema,
                          ChoiceInputSchema,
                          EmailInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('number input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                min: z.any().exactOptional(),
                                max: z.any().exactOptional(),
                                step: z.any().exactOptional(),
                                locale: z
                                  .string()
                                  .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                                  .exactOptional(),
                                style: z
                                  .enum(['decimal', 'currency', 'percent', 'unit'])
                                  .exactOptional(),
                                currency: z.string().exactOptional(),
                                unit: z
                                  .enum([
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
                                  ])
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('rating input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                buttonType: z
                                  .union([z.literal('Icons'), z.literal('Numbers')])
                                  .exactOptional(),
                                length: z.number().exactOptional(),
                                startsAt: z.any().exactOptional(),
                                labels: z
                                  .object({
                                    left: z.string().exactOptional(),
                                    right: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                customIcon: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    svg: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                isOneClickSubmitEnabled: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          FileInputSchema,
                          PictureChoiceInputSchema,
                          CardsSchema,
                        ]),
                        z.union([
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                content: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                dynamicVariableId: z.string().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                areInitialSearchButtonsVisible: z.boolean().exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('file input'),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isRequired: z.boolean().exactOptional(),
                                isMultipleAllowed: z.boolean().exactOptional(),
                                labels: z
                                  .object({
                                    placeholder: z.string().exactOptional(),
                                    button: z.string().exactOptional(),
                                    clear: z.string().exactOptional(),
                                    skip: z.string().exactOptional(),
                                    success: z
                                      .object({
                                        single: z.string().exactOptional(),
                                        multiple: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                allowedFileTypes: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    types: z.array(z.string()).exactOptional(),
                                  })
                                  .exactOptional(),
                                capture: z.enum(['environment', 'user']).exactOptional(),
                                sizeLimit: z.number().exactOptional(),
                                visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
                              })
                              .exactOptional(),
                          }),
                          z.object({
                            id: z.string(),
                            outgoingEdgeId: z.string().exactOptional(),
                            type: z.literal('picture choice input'),
                            items: z.array(
                              z.object({
                                id: z.string(),
                                blockId: z.string().exactOptional(),
                                outgoingEdgeId: z.string().exactOptional(),
                                pictureSrc: z.string().exactOptional(),
                                title: z.string().exactOptional(),
                                description: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                displayCondition: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    condition: z
                                      .object({
                                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                                        comparisons: z
                                          .array(
                                            z.object({
                                              id: z.any().exactOptional(),
                                              variableId: z.any().exactOptional(),
                                              comparisonOperator: z.any().exactOptional(),
                                              value: z.any().exactOptional(),
                                            }),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              }),
                            ),
                            options: z
                              .object({
                                variableId: z.string().exactOptional(),
                                isMultipleChoice: z.boolean().exactOptional(),
                                isSearchable: z.boolean().exactOptional(),
                                buttonLabel: z.string().exactOptional(),
                                searchInputPlaceholder: z.string().exactOptional(),
                                dynamicItems: z
                                  .object({
                                    isEnabled: z.boolean().exactOptional(),
                                    titlesVariableId: z.string().exactOptional(),
                                    descriptionsVariableId: z.string().exactOptional(),
                                    pictureSrcsVariableId: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        ]),
                      ]),
                      z.object({
                        prefilledValue: z.string().exactOptional(),
                        runtimeOptions: z
                          .object({
                            paymentIntentSecret: z.string(),
                            amountLabel: z.string(),
                            publicKey: z.string(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  clientSideActions: z
                    .array(
                      z.union([
                        z.object({
                          type: z.literal('scriptToExecute'),
                          scriptToExecute: z.object({
                            content: z.string(),
                            isUnsafe: z
                              .boolean()
                              .meta({
                                description:
                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                              })
                              .exactOptional(),
                            isCode: z.boolean().exactOptional(),
                            args: z.array(
                              z.object({
                                id: z.string(),
                                value: z
                                  .union([
                                    z.union([
                                      z.union([z.union([z.string(), z.number()]), z.boolean()]),
                                      z.array(z.union([z.string(), z.null()])),
                                    ]),
                                    z.null(),
                                  ])
                                  .exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('redirect'),
                          redirect: z.object({
                            url: z.string().exactOptional(),
                            isNewTab: z.boolean().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('chatwoot'),
                          chatwoot: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('googleAnalytics'),
                          googleAnalytics: z.object({
                            trackingId: z.string().exactOptional(),
                            category: z.string().exactOptional(),
                            action: z.string().exactOptional(),
                            label: z.string().exactOptional(),
                            value: z.any().exactOptional(),
                            sendTo: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('wait'),
                          wait: z.object({ secondsToWaitFor: z.number() }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('setVariable'),
                          setVariable: z.object({
                            scriptToExecute: z.object({
                              content: z.string(),
                              isUnsafe: z
                                .boolean()
                                .meta({
                                  description:
                                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                })
                                .exactOptional(),
                              isCode: z.boolean().exactOptional(),
                              args: z.array(
                                z.object({
                                  id: z.string(),
                                  value: z
                                    .union([
                                      z.union([
                                        z.union([z.union([z.any(), z.any()]), z.boolean()]),
                                        z.array(z.union([z.string(), z.null()])),
                                      ]),
                                      z.null(),
                                    ])
                                    .exactOptional(),
                                }),
                              ),
                            }),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('streamOpenAiChatCompletion'),
                          streamOpenAiChatCompletion: z.object({
                            messages: z.array(
                              z.object({
                                content: z.string().exactOptional(),
                                role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                              }),
                            ),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('httpRequestToExecute'),
                          httpRequestToExecute: z.object({
                            url: z.string(),
                            headers: z.record(z.string(), z.string()).exactOptional(),
                            body: z.any().exactOptional(),
                            method: z
                              .enum([
                                'POST',
                                'GET',
                                'PUT',
                                'DELETE',
                                'PATCH',
                                'HEAD',
                                'CONNECT',
                                'OPTIONS',
                                'TRACE',
                              ])
                              .exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('startPropsToInject'),
                          startPropsToInject: z.object({
                            googleAnalyticsId: z.string().exactOptional(),
                            pixelIds: z.array(z.string()).exactOptional(),
                            gtmId: z.string().exactOptional(),
                            customHeadCode: z.string().exactOptional(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('pixel'),
                          pixel: z.union([
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.any().exactOptional(),
                            }),
                            LeadSchema,
                            z.object({
                              pixelId: z.string().exactOptional(),
                              isInitSkip: z.boolean().exactOptional(),
                              params: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    key: z.string().exactOptional(),
                                    value: z.any().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              eventType: z.literal('Custom'),
                              name: z.string().exactOptional(),
                            }),
                          ]),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('stream'),
                          stream: z.literal(true),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('codeToExecute'),
                          codeToExecute: z.object({
                            args: z.record(z.string(), z.any()),
                            content: z.string(),
                          }),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                        z.object({
                          type: z.literal('listenForWebhook'),
                          room: z.string(),
                          token: z.string(),
                          lastBubbleBlockId: z.string().exactOptional(),
                          expectsDedicatedReply: z.boolean().exactOptional(),
                        }),
                      ]),
                    )
                    .meta({ description: 'Actions to execute on the client side' })
                    .exactOptional(),
                  logs: z
                    .array(
                      z.object({
                        status: z.string().exactOptional(),
                        description: z.string(),
                        details: z.string().exactOptional(),
                        context: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: 'Logs that were saved during the last execution' })
                    .exactOptional(),
                  dynamicTheme: z
                    .object({
                      hostAvatarUrl: z.string().exactOptional(),
                      guestAvatarUrl: z.string().exactOptional(),
                      backgroundUrl: z.string().exactOptional(),
                    })
                    .meta({
                      description:
                        'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                    })
                    .exactOptional(),
                  progress: z
                    .number()
                    .meta({
                      description:
                        'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', z.object({ templateSlug: z.string() })),
    validator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({
            description:
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
          })
          .exactOptional(),
        startFrom: z
          .union([
            z.object({ type: z.literal('group'), groupId: z.string() }),
            z.object({ type: z.literal('event'), eventId: z.string() }),
          ])
          .exactOptional(),
        message: z
          .union([
            z.object({
              type: z.literal('text'),
              text: z.string(),
              metadata: z.object({ replyId: z.string().exactOptional() }).exactOptional(),
              attachedFileUrls: z
                .array(z.string())
                .meta({
                  description:
                    'Can only be provided if current input block is a text input block that allows attachments',
                })
                .exactOptional(),
            }),
            z
              .object({ type: z.literal('audio'), url: z.string() })
              .meta({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
            z.object({ type: z.literal('command'), command: z.string() }),
          ])
          .meta({
            description:
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
          })
          .exactOptional(),
        isStreamEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          })
          .exactOptional(),
        isOnlyRegistering: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          })
          .exactOptional(),
        prefilledVariables: z
          .record(z.string(), z.any())
          .meta({
            description:
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
          })
          .exactOptional(),
        textBubbleContentFormat: z
          .enum(['richText', 'markdown'])
          .default('richText')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/usage',
    describeRoute({
      operationId: 'billing-getUsage',
      summary: 'Get current plan usage',
      tags: ['Billing'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalChatsUsed: z.number(),
                  resetsAt: z.iso.datetime({ offset: true }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/invoices',
    describeRoute({
      operationId: 'billing-listInvoices',
      summary: 'List invoices',
      tags: ['Billing'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  invoices: z.array(
                    z.object({
                      id: z.string(),
                      url: z.string(),
                      amount: z.number(),
                      currency: z.string(),
                      date: z.union([z.number(), z.null()]),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
