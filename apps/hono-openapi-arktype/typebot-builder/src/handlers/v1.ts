import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  typebots: type(
                    type(
                      type({
                        version: "'3' | '4' | '5'",
                        groups: type(
                          type({
                            id: 'string',
                            title: 'string',
                            graphCoordinates: type({ x: 'number', y: 'number' }),
                            blocks: type(
                              type(
                                type(
                                  type(
                                    type(StartSchema).or(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'text'",
                                                'content?': type({
                                                  'html?': 'unknown',
                                                  'richText?': 'unknown',
                                                  'plainText?': 'unknown',
                                                }),
                                              }),
                                            ).or(ImageSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'video'",
                                              'content?': type({
                                                'url?': 'unknown',
                                                'id?': 'unknown',
                                                'type?': 'unknown',
                                                'height?': 'unknown',
                                                'aspectRatio?': 'unknown',
                                                'maxWidth?': 'unknown',
                                                'queryParamsStr?': 'unknown',
                                                'areControlsDisplayed?': 'unknown',
                                                'isAutoplayEnabled?': 'unknown',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'embed'",
                                            'content?': type({
                                              'url?': 'unknown',
                                              'height?': 'unknown',
                                              'waitForEvent?': 'unknown',
                                            }),
                                          }),
                                        ),
                                      ).or(AudioSchema),
                                    ),
                                  ).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(TextInputSchema).or(
                                                            EmailInputSchema,
                                                          ),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'number input'",
                                                            'options?': type({
                                                              'variableId?': 'unknown',
                                                              'labels?': 'unknown',
                                                              'min?': 'unknown',
                                                              'max?': 'unknown',
                                                              'step?': 'unknown',
                                                              'locale?': 'unknown',
                                                              'style?': 'unknown',
                                                              'currency?': 'unknown',
                                                              'unit?': 'unknown',
                                                            }),
                                                          }),
                                                        ),
                                                      ).or(UrlInputSchema),
                                                    ).or(PhoneNumberInputSchema),
                                                  ).or(DateInputSchema),
                                                ).or(TimeInputSchema),
                                              ).or(PaymentInputSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'rating input'",
                                                'options?': type({
                                                  'variableId?': 'unknown',
                                                  'buttonType?': 'unknown',
                                                  'length?': 'unknown',
                                                  'startsAt?': 'unknown',
                                                  'labels?': 'unknown',
                                                  'customIcon?': 'unknown',
                                                  'isOneClickSubmitEnabled?': 'unknown',
                                                }),
                                              }),
                                            ),
                                          ).or(CardsSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'choice input'",
                                            items: type('unknown | null').array(),
                                            'options?': type({
                                              'variableId?': 'unknown',
                                              'isMultipleChoice?': 'unknown',
                                              'buttonLabel?': 'unknown',
                                              'dynamicVariableId?': 'unknown',
                                              'isSearchable?': 'unknown',
                                              'searchInputPlaceholder?': 'unknown',
                                              'areInitialSearchButtonsVisible?': 'unknown',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'file input'",
                                          'options?': type({
                                            'variableId?': 'unknown',
                                            'isRequired?': 'unknown',
                                            'isMultipleAllowed?': 'unknown',
                                            'labels?': 'unknown',
                                            'allowedFileTypes?': 'unknown',
                                            'capture?': 'unknown',
                                            'sizeLimit?': 'unknown',
                                            'visibility?': 'unknown',
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'picture choice input'",
                                        items: type('unknown | null').array(),
                                        'options?': type({
                                          'variableId?': 'unknown',
                                          'isMultipleChoice?': 'unknown',
                                          'isSearchable?': 'unknown',
                                          'buttonLabel?': 'unknown',
                                          'searchInputPlaceholder?': 'unknown',
                                          'dynamicItems?': 'unknown',
                                        }),
                                      }),
                                    ),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(CodeSchema).or(RedirectSchema)).or(
                                                SetVariableSchema,
                                              ),
                                            ).or(TypebotLinkSchema),
                                          ).or(WaitSchema),
                                        ).or(JumpSchema),
                                      ).or(ReturnSchema),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'Condition'",
                                        items: type('unknown | null').array(),
                                        'options?': 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'AB test'",
                                      items: type(['unknown | null', 'unknown | null']),
                                      'options?': type({ 'aPercent?': 'unknown' }),
                                    }),
                                  ),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(ChatwootSchema).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'Google Analytics'",
                                                    'options?': type({
                                                      'trackingId?': 'unknown',
                                                      'category?': 'unknown',
                                                      'action?': 'unknown',
                                                      'label?': 'unknown',
                                                      'value?': 'unknown',
                                                      'sendTo?': 'unknown',
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'OpenAI'",
                                                  'options?':
                                                    'unknown | unknown | unknown | unknown',
                                                }),
                                              ),
                                            ).or(EmailSchema),
                                          ).or(PixelSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'Google Sheets'",
                                            'options?': 'unknown | unknown | unknown | unknown',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'Make.com'",
                                          'options?': type({
                                            'variablesForTest?': 'unknown',
                                            'responseVariableMapping?': 'unknown',
                                            'isCustomBody?': 'unknown',
                                            'isExecutedOnClient?': 'unknown',
                                            'webhook?': 'unknown',
                                            'timeout?': 'unknown',
                                            'proxyCredentialsId?': 'unknown',
                                          }),
                                          'webhookId?': 'string',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'Pabbly'",
                                        'options?': type({
                                          'variablesForTest?': 'unknown',
                                          'responseVariableMapping?': 'unknown',
                                          'isCustomBody?': 'unknown',
                                          'isExecutedOnClient?': 'unknown',
                                          'webhook?': 'unknown',
                                          'timeout?': 'unknown',
                                          'proxyCredentialsId?': 'unknown',
                                        }),
                                        'webhookId?': 'string',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: type("'Webhook'").describe(
                                        'Legacy name for HTTP Request block',
                                      ),
                                      'options?': type({
                                        'variablesForTest?': 'unknown',
                                        'responseVariableMapping?': 'unknown',
                                        'isCustomBody?': 'unknown',
                                        'isExecutedOnClient?': 'unknown',
                                        'webhook?': 'unknown',
                                        'timeout?': 'unknown',
                                        'proxyCredentialsId?': 'unknown',
                                      }),
                                      'webhookId?': 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'Zapier'",
                                    'options?': type({
                                      'variablesForTest?': 'unknown',
                                      'responseVariableMapping?': 'unknown',
                                      'isCustomBody?': 'unknown',
                                      'isExecutedOnClient?': 'unknown',
                                      'webhook?': 'unknown',
                                      'timeout?': 'unknown',
                                      'proxyCredentialsId?': 'unknown',
                                    }),
                                    'webhookId?': 'string',
                                  }),
                                ),
                              ),
                            ).array(),
                          }),
                        ).array(),
                        variables: type(
                          type({
                            id: 'string',
                            name: 'string',
                            'isSessionVariable?': 'boolean',
                            'value?': type(type('string').or(type('string | null').array())).or(
                              'null',
                            ),
                          }),
                        ).array(),
                        name: 'string',
                      }),
                    ).or(
                      type({
                        version: "'6' | '6.1'",
                        groups: type(
                          type({
                            id: 'string',
                            title: 'string',
                            graphCoordinates: type({ x: 'number', y: 'number' }),
                            blocks: type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(StartSchema).or(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'text'",
                                                  'content?': type({
                                                    'html?': 'unknown',
                                                    'richText?': 'unknown',
                                                    'plainText?': 'unknown',
                                                  }),
                                                }),
                                              ).or(ImageSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'video'",
                                                'content?': type({
                                                  'url?': 'unknown',
                                                  'id?': 'unknown',
                                                  'type?': 'unknown',
                                                  'height?': 'unknown',
                                                  'aspectRatio?': 'unknown',
                                                  'maxWidth?': 'unknown',
                                                  'queryParamsStr?': 'unknown',
                                                  'areControlsDisplayed?': 'unknown',
                                                  'isAutoplayEnabled?': 'unknown',
                                                }),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'embed'",
                                              'content?': type({
                                                'url?': 'unknown',
                                                'height?': 'unknown',
                                                'waitForEvent?': 'unknown',
                                              }),
                                            }),
                                          ),
                                        ).or(AudioSchema),
                                      ),
                                    ).or(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(TextInputSchema).or(
                                                              EmailInputSchema,
                                                            ),
                                                          ).or(
                                                            type({
                                                              id: 'string',
                                                              'outgoingEdgeId?': 'string',
                                                              type: "'number input'",
                                                              'options?': type({
                                                                'variableId?': 'unknown',
                                                                'labels?': 'unknown',
                                                                'min?': 'unknown',
                                                                'max?': 'unknown',
                                                                'step?': 'unknown',
                                                                'locale?': 'unknown',
                                                                'style?': 'unknown',
                                                                'currency?': 'unknown',
                                                                'unit?': 'unknown',
                                                              }),
                                                            }),
                                                          ),
                                                        ).or(UrlInputSchema),
                                                      ).or(PhoneNumberInputSchema),
                                                    ).or(DateInputSchema),
                                                  ).or(TimeInputSchema),
                                                ).or(PaymentInputSchema),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'rating input'",
                                                  'options?': type({
                                                    'variableId?': 'unknown',
                                                    'buttonType?': 'unknown',
                                                    'length?': 'unknown',
                                                    'startsAt?': 'unknown',
                                                    'labels?': 'unknown',
                                                    'customIcon?': 'unknown',
                                                    'isOneClickSubmitEnabled?': 'unknown',
                                                  }),
                                                }),
                                              ),
                                            ).or(CardsSchema),
                                          ).or(ChoiceInputSchema),
                                        ).or(FileInputSchema),
                                      ).or(PictureChoiceInputSchema),
                                    ),
                                  ).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(type(CodeSchema).or(RedirectSchema)).or(
                                                    SetVariableSchema,
                                                  ),
                                                ).or(TypebotLinkSchema),
                                              ).or(WaitSchema),
                                            ).or(JumpSchema),
                                          ).or(ReturnSchema),
                                        ).or(ConditionSchema),
                                      ).or(AbTestSchema),
                                    ).or(WebhookSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(ChatwootSchema).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'Google Analytics'",
                                                      'options?': type({
                                                        'trackingId?': 'unknown',
                                                        'category?': 'unknown',
                                                        'action?': 'unknown',
                                                        'label?': 'unknown',
                                                        'value?': 'unknown',
                                                        'sendTo?': 'unknown',
                                                      }),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'OpenAI'",
                                                    'options?':
                                                      'unknown | unknown | unknown | unknown',
                                                  }),
                                                ),
                                              ).or(EmailSchema),
                                            ).or(PixelSchema),
                                          ).or(GoogleSheetsSchema),
                                        ).or(MakeComSchema),
                                      ).or(PabblySchema),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: type("'Webhook'").describe(
                                          'Legacy name for HTTP Request block',
                                        ),
                                        'options?': type({
                                          'variablesForTest?': 'unknown',
                                          'responseVariableMapping?': 'unknown',
                                          'isCustomBody?': 'unknown',
                                          'isExecutedOnClient?': 'unknown',
                                          'webhook?': 'unknown',
                                          'timeout?': 'unknown',
                                          'proxyCredentialsId?': 'unknown',
                                        }),
                                      }),
                                    ),
                                  ).or(ZapierSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      id: 'string',
                                                                      'outgoingEdgeId?': 'string',
                                                                      type: "'openai'",
                                                                      'options?':
                                                                        'unknown | unknown | unknown | unknown | unknown | unknown | unknown',
                                                                    }),
                                                                  ).or(CalComSchema),
                                                                ).or(ChatNodeSchema),
                                                              ).or(QrCodeSchema),
                                                            ).or(
                                                              type({
                                                                id: 'string',
                                                                'outgoingEdgeId?': 'string',
                                                                type: "'dify-ai'",
                                                                'options?':
                                                                  'unknown | unknown | unknown',
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              id: 'string',
                                                              'outgoingEdgeId?': 'string',
                                                              type: "'mistral'",
                                                              'options?':
                                                                'unknown | unknown | unknown',
                                                            }),
                                                          ),
                                                        ).or(ElevenlabsSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'anthropic'",
                                                          'options?': 'unknown | unknown | unknown',
                                                        }),
                                                      ),
                                                    ).or(
                                                      type({
                                                        id: 'string',
                                                        'outgoingEdgeId?': 'string',
                                                        type: "'together-ai'",
                                                        'options?': 'unknown | unknown',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'open-router'",
                                                      'options?': 'unknown | unknown',
                                                    }),
                                                  ),
                                                ).or(NocodbSchema),
                                              ).or(SegmentSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'groq'",
                                                'options?': 'unknown | unknown',
                                              }),
                                            ),
                                          ).or(ZendeskSchema),
                                        ).or(PosthogSchema),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'perplexity'",
                                          'options?': 'unknown | unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'deepseek'",
                                        'options?': 'unknown | unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'blink'",
                                      'options?': 'unknown | unknown | unknown | unknown | unknown',
                                    }),
                                  ),
                                ).or(GmailSchema),
                              ),
                            ).array(),
                          }),
                        ).array(),
                        variables: type(
                          type({
                            id: 'string',
                            name: 'string',
                            'isSessionVariable?': 'boolean',
                            'value?': type(type('string').or(type('string | null').array())).or(
                              'null',
                            ),
                          }),
                        ).array(),
                        name: 'string',
                      }),
                    ),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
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
                type({
                  totalAnswers: type(
                    type({ blockId: 'string', 'itemId?': 'string', total: 'number' }),
                  ).array(),
                  offDefaultPathVisitedEdges: type(
                    type({
                      id: 'string',
                      total: 'number',
                      to: type(type({ groupId: 'string', 'blockId?': 'string' })).or('null'),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
    validator(
      'query',
      type({
        'timeFilter?':
          "'today' | 'last7Days' | 'last30Days' | 'monthToDate' | 'lastMonth' | 'yearToDate' | 'allTime'",
        'timeZone?': 'string',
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
                type({
                  stats: type({
                    totalViews: 'number',
                    totalStarts: 'number',
                    totalCompleted: 'number',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
    validator(
      'query',
      type({
        'timeFilter?':
          "'today' | 'last7Days' | 'last30Days' | 'monthToDate' | 'lastMonth' | 'yearToDate' | 'allTime'",
        'timeZone?': 'string',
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
          content: { 'application/json': { schema: resolver(type('unknown | unknown')) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'name?': type(
          type('unknown').narrow((data) => typeof data !== 'string' || data.length >= 1),
        ).or('null'),
        'icon?': 'string | string | null | null',
        '+': 'reject',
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
                type({
                  workspaces: type(
                    type({
                      id: 'string',
                      name: 'string',
                      icon: 'string | null',
                      plan: "'FREE' | 'STARTER' | 'PRO' | 'LIFETIME' | 'OFFERED' | 'CUSTOM' | 'UNLIMITED' | 'ENTERPRISE'",
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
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
                type({
                  workspace: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    icon: 'string | null',
                    plan: "'FREE' | 'STARTER' | 'PRO' | 'LIFETIME' | 'OFFERED' | 'CUSTOM' | 'UNLIMITED' | 'ENTERPRISE'",
                    stripeId: 'string | null',
                    settings: type(type({})).or('null'),
                    isSuspended: 'boolean',
                    isPastDue: 'boolean',
                    isVerified: 'boolean | null',
                    chatsHardLimit: 'number | null',
                    lastActivityAt: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', type({ 'icon?': 'string', name: 'string' })),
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
                type({
                  workspace: type(
                    type({
                      id: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      updatedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      name: 'string',
                      icon: 'string | null',
                      plan: "'FREE' | 'STARTER' | 'PRO' | 'LIFETIME' | 'OFFERED' | 'CUSTOM' | 'UNLIMITED' | 'ENTERPRISE'",
                      stripeId: 'string | null',
                      settings: type(type({})).or('null'),
                      customChatsLimit: 'number | null',
                      customSeatsLimit: 'number | null',
                      isSuspended: 'boolean',
                      isPastDue: 'boolean',
                      isVerified: 'boolean | null',
                      chatsHardLimit: 'number | null',
                      lastActivityAt: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).or('null'),
                    }),
                  ).or(
                    type({
                      id: 'string',
                      name: 'string',
                      icon: 'string | null',
                      plan: "'FREE' | 'STARTER' | 'PRO' | 'LIFETIME' | 'OFFERED' | 'CUSTOM' | 'UNLIMITED' | 'ENTERPRISE'",
                      isSuspended: 'boolean',
                      isPastDue: 'boolean',
                      isVerified: 'boolean | null',
                    }),
                  ),
                  currentUserMode: "'read' | 'write' | 'guest'",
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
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
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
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
                type({ workspace: type({ name: 'string', icon: 'string | null' }) }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
      }),
    ),
    validator('json', type({ 'name?': 'string', 'icon?': 'string' })),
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
                type({
                  members: type(
                    type({
                      workspaceId: 'string',
                      userId: 'string',
                      user: type({
                        name: 'string | null',
                        email: 'string | null',
                        image: 'string | null',
                      }),
                      role: "'ADMIN' | 'MEMBER' | 'GUEST'",
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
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
                type({
                  invitations: type(
                    type({
                      id: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      updatedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      email: 'string',
                      type: "'ADMIN' | 'MEMBER' | 'GUEST'",
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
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
                type({
                  typebots: type(
                    type({
                      name: 'string',
                      icon: 'string | null',
                      id: 'string',
                      spaceId: 'string | null',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'publishedTypebotId?': 'string',
                      accessRight: "'read' | 'write' | 'guest'",
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
        'folderId?': 'string',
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
                type({
                  typebot: type({
                    version: "'6' | '6.1'",
                    id: 'string',
                    name: 'string',
                    events: type([
                      type({
                        id: 'string',
                        'outgoingEdgeId?': 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        type: "'start'",
                      }),
                    ]),
                    groups: type(
                      type({
                        id: 'string',
                        title: 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        blocks: type(
                          type(
                            type(
                              type(
                                type(
                                  type(StartSchema).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'text'",
                                              'content?': type({
                                                'html?': 'string',
                                                'richText?': type('unknown | null').array(),
                                                'plainText?': 'string',
                                              }),
                                            }),
                                          ).or(ImageSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'video'",
                                            'content?': type({
                                              'url?': 'string',
                                              'id?': 'string',
                                              'type?':
                                                "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                              'height?': 'unknown',
                                              'aspectRatio?': 'string',
                                              'maxWidth?': 'string',
                                              'queryParamsStr?': 'string',
                                              'areControlsDisplayed?': 'boolean',
                                              'isAutoplayEnabled?': 'boolean',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'embed'",
                                          'content?': type({
                                            'url?': 'string',
                                            'height?': 'unknown',
                                            'waitForEvent?': type({
                                              'isEnabled?': 'boolean',
                                              'name?': 'string',
                                              'saveDataInVariableId?': 'string',
                                            }),
                                          }),
                                        }),
                                      ),
                                    ).or(AudioSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(TextInputSchema).or(EmailInputSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'number input'",
                                                          'options?': type({
                                                            'variableId?': 'string',
                                                            'labels?': type({
                                                              'placeholder?': 'string',
                                                              'button?': 'string',
                                                            }),
                                                            'min?': 'unknown',
                                                            'max?': 'unknown',
                                                            'step?': 'unknown',
                                                            'locale?':
                                                              type('string').and(
                                                                /^[a-z]{2}(-[A-Z]{2})?$/,
                                                              ),
                                                            'style?':
                                                              "'decimal' | 'currency' | 'percent' | 'unit'",
                                                            'currency?': 'string',
                                                            'unit?': type.enumerated(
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
                                                            ),
                                                          }),
                                                        }),
                                                      ),
                                                    ).or(UrlInputSchema),
                                                  ).or(PhoneNumberInputSchema),
                                                ).or(DateInputSchema),
                                              ).or(TimeInputSchema),
                                            ).or(PaymentInputSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'rating input'",
                                              'options?': type({
                                                'variableId?': 'string',
                                                'buttonType?': "'Icons' | 'Numbers'",
                                                'length?': 'number',
                                                'startsAt?': 'unknown',
                                                'labels?': type({
                                                  'left?': 'string',
                                                  'right?': 'string',
                                                  'button?': 'string',
                                                }),
                                                'customIcon?': type({
                                                  'isEnabled?': 'boolean',
                                                  'svg?': 'string',
                                                }),
                                                'isOneClickSubmitEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(CardsSchema),
                                      ).or(ChoiceInputSchema),
                                    ).or(FileInputSchema),
                                  ).or(PictureChoiceInputSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(CodeSchema).or(RedirectSchema)).or(
                                                SetVariableSchema,
                                              ),
                                            ).or(TypebotLinkSchema),
                                          ).or(WaitSchema),
                                        ).or(JumpSchema),
                                      ).or(ReturnSchema),
                                    ).or(ConditionSchema),
                                  ).or(AbTestSchema),
                                ).or(WebhookSchema),
                              ),
                            ).or(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(ChatwootSchema).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'Google Analytics'",
                                                  'options?': type({
                                                    'trackingId?': 'string',
                                                    'category?': 'string',
                                                    'action?': 'string',
                                                    'label?': 'string',
                                                    'value?': 'unknown',
                                                    'sendTo?': 'string',
                                                  }),
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'OpenAI'",
                                                'options?': type(
                                                  type(
                                                    type(
                                                      type({
                                                        'task?': 'unknown',
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        task: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'advancedSettings?': type({
                                                          'temperature?': 'unknown',
                                                        }),
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ),
                                                  ).or(CreateImageSchema),
                                                ).or(CreateSpeechSchema),
                                              }),
                                            ),
                                          ).or(EmailSchema),
                                        ).or(PixelSchema),
                                      ).or(GoogleSheetsSchema),
                                    ).or(MakeComSchema),
                                  ).or(PabblySchema),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: type("'Webhook'").describe(
                                      'Legacy name for HTTP Request block',
                                    ),
                                    'options?': type({
                                      'variablesForTest?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'value?': 'unknown',
                                        }),
                                      ).array(),
                                      'responseVariableMapping?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'bodyPath?': 'unknown',
                                        }),
                                      ).array(),
                                      'isCustomBody?': 'boolean',
                                      'isExecutedOnClient?': 'boolean',
                                      'webhook?': type({
                                        'queryParams?': type('unknown | null').array(),
                                        'headers?': type('unknown | null').array(),
                                        'method?':
                                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                        'url?': 'string',
                                        'body?': 'string',
                                      }),
                                      'timeout?': 'number >= 1 & number <= 120',
                                      'proxyCredentialsId?': 'string',
                                    }),
                                  }),
                                ),
                              ).or(ZapierSchema),
                            ),
                          ).or(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type({
                                                                  id: 'string',
                                                                  'outgoingEdgeId?': 'string',
                                                                  type: "'openai'",
                                                                  'options?': type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                'action?':
                                                                                  'unknown',
                                                                              }),
                                                                            ).or(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                action:
                                                                                  "'Create chat completion'",
                                                                                'model?': 'string',
                                                                                'messages?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'tools?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'temperature?':
                                                                                  'unknown',
                                                                                'responseMapping?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                              }),
                                                                            ),
                                                                          ).or(AskAssistantSchema),
                                                                        ).or(
                                                                          type({
                                                                            'baseUrl?': 'string',
                                                                            'apiVersion?': 'string',
                                                                            'credentialsId?':
                                                                              'string',
                                                                            action: "'Ask Model'",
                                                                            'model?': 'string',
                                                                            'message?': 'string',
                                                                            'instructions?':
                                                                              'string',
                                                                            'responseIdVariableId?':
                                                                              'string',
                                                                            'fileSearchVectorStoreIds?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'fileSearchMaxNumResults?':
                                                                              'unknown',
                                                                            'fileSearchScoreThreshold?':
                                                                              'unknown',
                                                                            'webSearchEnabled?':
                                                                              'boolean',
                                                                            'codeInterpreterEnabled?':
                                                                              'boolean',
                                                                            'functions?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'temperature?':
                                                                              'unknown',
                                                                            'responseMapping?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'baseUrl?': 'string',
                                                                          'apiVersion?': 'string',
                                                                          'credentialsId?':
                                                                            'string',
                                                                          action:
                                                                            "'Generate variables'",
                                                                          'model?': 'string',
                                                                          'prompt?': 'string',
                                                                          'variablesToExtract?':
                                                                            type(
                                                                              'unknown | null',
                                                                            ).array(),
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'baseUrl?': 'string',
                                                                        'apiVersion?': 'string',
                                                                        'credentialsId?': 'string',
                                                                        action: "'Create speech'",
                                                                        'model?': 'string',
                                                                        'input?': 'string',
                                                                        'instructions?': 'string',
                                                                        'voice?':
                                                                          "'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'",
                                                                        'saveUrlInVariableId?':
                                                                          'string',
                                                                      }),
                                                                    ),
                                                                  ).or(CreateTranscriptionSchema),
                                                                }),
                                                              ).or(CalComSchema),
                                                            ).or(ChatNodeSchema),
                                                          ).or(QrCodeSchema),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'dify-ai'",
                                                            'options?': type(
                                                              type(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  'action?': 'unknown',
                                                                }),
                                                              ).or(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  action: "'Create Chat Message'",
                                                                  'query?': 'string',
                                                                  'conversationVariableId?':
                                                                    'string',
                                                                  'user?': 'string',
                                                                  'inputs?':
                                                                    type('unknown | null').array(),
                                                                  'responseMapping?': 'unknown',
                                                                }),
                                                              ),
                                                            ).or(QueryKnowledgeBaseSchema),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'mistral'",
                                                          'options?': type(
                                                            type(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                'action?': 'unknown',
                                                              }),
                                                            ).or(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                action: "'Create chat completion'",
                                                                'model?': 'string',
                                                                'messages?':
                                                                  type('unknown | null').array(),
                                                                'tools?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
                                                            }),
                                                          ),
                                                        }),
                                                      ),
                                                    ).or(ElevenlabsSchema),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'anthropic'",
                                                      'options?': type(
                                                        type(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            'action?': 'unknown',
                                                          }),
                                                        ).or(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            action: "'Create Chat Message'",
                                                            'model?': 'string',
                                                            'messages?':
                                                              type('unknown | null').array(),
                                                            'tools?':
                                                              type('unknown | null').array(),
                                                            'systemMessage?': 'string',
                                                            'temperature?': 'unknown',
                                                            'maxTokens?': 'unknown',
                                                            'responseMapping?':
                                                              type('unknown | null').array(),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'credentialsId?': 'string',
                                                          action: "'Generate variables'",
                                                          'model?': 'string',
                                                          'prompt?': 'string',
                                                          'variablesToExtract?':
                                                            type('unknown | null').array(),
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'together-ai'",
                                                    'options?': type(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        'action?': 'unknown',
                                                      }),
                                                    ).or(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        action: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'tools?': type('unknown | null').array(),
                                                        'temperature?': 'unknown',
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                      }),
                                                    ),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'open-router'",
                                                  'options?': type(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      'action?': 'unknown',
                                                    }),
                                                  ).or(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      action: "'Create chat completion'",
                                                      'model?': 'string',
                                                      'messages?': type('unknown | null').array(),
                                                      'tools?': type('unknown | null').array(),
                                                      'temperature?': 'unknown',
                                                      'responseMapping?':
                                                        type('unknown | null').array(),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                            ).or(NocodbSchema),
                                          ).or(SegmentSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'groq'",
                                            'options?': type(
                                              type({
                                                'credentialsId?': 'string',
                                                'action?': 'unknown',
                                              }),
                                            ).or(
                                              type({
                                                'credentialsId?': 'string',
                                                action: "'Create chat completion'",
                                                'model?': 'string',
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'temperature?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          }),
                                        ),
                                      ).or(ZendeskSchema),
                                    ).or(PosthogSchema),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'perplexity'",
                                      'options?': type(
                                        type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Create chat completion'",
                                          'model?': 'string',
                                          'messages?': type('unknown | null').array(),
                                          'tools?': type('unknown | null').array(),
                                          'temperature?': 'unknown',
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'deepseek'",
                                    'options?': type(
                                      type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                    ).or(
                                      type({
                                        'credentialsId?': 'string',
                                        action: "'Create chat completion'",
                                        'model?': 'string',
                                        'messages?': type('unknown | null').array(),
                                        'tools?': type('unknown | null').array(),
                                        'temperature?': 'unknown',
                                        'responseMapping?': type('unknown | null').array(),
                                      }),
                                    ),
                                  }),
                                ),
                              ).or(
                                type({
                                  id: 'string',
                                  'outgoingEdgeId?': 'string',
                                  type: "'blink'",
                                  'options?': type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            'credentialsId?': 'string',
                                            'action?': 'unknown',
                                          }),
                                        ).or(GetUsersSchema),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Send Feed Event'",
                                          'categoryId?': 'string',
                                          'ribbonColor?': 'string',
                                          'sections?': type('unknown | null').array(),
                                          'allowComments?': 'boolean',
                                          'allowReactions?': 'boolean',
                                          'userIds?': type('unknown | null').array(),
                                          'groupIds?': type('unknown | null').array(),
                                          'pushNotification?': type({
                                            'title?': 'unknown',
                                            'text?': 'unknown',
                                          }),
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    ).or(SendChatMessageSchema),
                                  ).or(
                                    type({
                                      'credentialsId?': 'string',
                                      action: "'Redirect'",
                                      'url?': 'string',
                                    }),
                                  ),
                                }),
                              ),
                            ).or(GmailSchema),
                          ),
                        ).array(),
                      }),
                    ).array(),
                    edges: type(
                      type({
                        id: 'string',
                        from: type(
                          type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                        ).or(type({ eventId: 'string' })),
                        to: type({ groupId: 'string', 'blockId?': 'string' }),
                      }),
                    ).array(),
                    variables: type(
                      type({
                        id: 'string',
                        name: 'string',
                        'isSessionVariable?': 'boolean',
                        'value?': type(type('string').or(type('string | null').array())).or('null'),
                      }),
                    ).array(),
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    selectedThemeTemplateId: 'string | null',
                    settings: type({
                      'general?': type({
                        'isBrandingEnabled?': 'boolean',
                        'isTypingEmulationEnabled?': 'boolean',
                        'isInputPrefillEnabled?': 'boolean',
                        'isHideQueryParamsEnabled?': 'boolean',
                        'isNewResultOnRefreshEnabled?': 'boolean',
                        'rememberUser?': type({
                          'isEnabled?': 'boolean',
                          'storage?': "'session' | 'local'",
                        }),
                        'systemMessages?': type({
                          'invalidMessage?': 'string',
                          'botClosed?': 'string',
                          'networkErrorTitle?': 'string',
                          'networkErrorMessage?': 'string',
                          'popupBlockedTitle?': 'string',
                          'popupBlockedDescription?': 'string',
                          'popupBlockedButtonLabel?': 'string',
                          'fileUploadError?': 'string',
                          'fileUploadSizeError?': 'string',
                          'whatsAppPictureChoiceSelectLabel?': 'string',
                        }),
                      }),
                      'typingEmulation?': type({
                        'enabled?': 'boolean',
                        'speed?': 'number',
                        'maxDelay?': 'number',
                        'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                        'isDisabledOnFirstMessage?': 'boolean',
                      }),
                      'metadata?': type({
                        'title?': 'string',
                        'description?': 'string',
                        'imageUrl?': 'string',
                        'favIconUrl?': 'string',
                        'customHeadCode?': 'string',
                        'googleTagManagerId?': 'string',
                        'allowIndexing?': 'boolean',
                      }),
                      'whatsApp?': 'unknown',
                      'publicShare?': type({ 'isEnabled?': 'boolean' }),
                      'security?': type({ 'allowedOrigins?': 'string[]' }),
                    }),
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    icon: 'string | null',
                    folderId: 'string | null',
                    publicId: 'string | null',
                    customDomain: 'string | null',
                    workspaceId: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    resultsTablePreferences: type(
                      type({
                        columnsOrder: 'string[]',
                        columnsVisibility: type({ '[string]': 'boolean' }),
                        columnsWidth: type({ '[string]': 'number' }),
                      }),
                    ).or('null'),
                    isArchived: 'boolean',
                    isClosed: 'boolean',
                    whatsAppCredentialsId: 'string | null',
                    riskLevel: 'number | null',
                    spaceId: 'string | null',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      type({
        workspaceId: 'string',
        typebot: type({
          'name?': 'string',
          'icon?': 'string | null',
          'selectedThemeTemplateId?': 'string | null',
          'groups?': type(
            type({
              id: 'string',
              title: 'string',
              graphCoordinates: type({ x: 'number', y: 'number' }),
              blocks: type(
                type(
                  type(
                    type(
                      type(
                        type(StartSchema).or(
                          type(
                            type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(
                              EmbedSchema,
                            ),
                          ).or(AudioSchema),
                        ),
                      ).or(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
                                              NumberInputSchema,
                                            ),
                                          ).or(UrlInputSchema),
                                        ).or(PhoneNumberInputSchema),
                                      ).or(DateInputSchema),
                                    ).or(TimeInputSchema),
                                  ).or(PaymentInputSchema),
                                ).or(RatingInputSchema),
                              ).or(CardsSchema),
                            ).or(ChoiceInputSchema),
                          ).or(FileInputSchema),
                        ).or(PictureChoiceInputSchema),
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema),
                                  ).or(TypebotLinkSchema),
                                ).or(WaitSchema),
                              ).or(JumpSchema),
                            ).or(ReturnSchema),
                          ).or(ConditionSchema),
                        ).or(AbTestSchema),
                      ).or(WebhookSchema),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(
                                    OpenaiSchema,
                                  ),
                                ).or(EmailSchema),
                              ).or(PixelSchema),
                            ).or(GoogleSheetsSchema),
                          ).or(MakeComSchema),
                        ).or(PabblySchema),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
                          'options?': type({
                            'variablesForTest?': type(
                              type({
                                'id?': 'unknown',
                                'variableId?': 'unknown',
                                'value?': 'unknown',
                              }),
                            ).array(),
                            'responseVariableMapping?': type(
                              type({
                                'id?': 'unknown',
                                'variableId?': 'unknown',
                                'bodyPath?': 'unknown',
                              }),
                            ).array(),
                            'isCustomBody?': 'boolean',
                            'isExecutedOnClient?': 'boolean',
                            'webhook?': type({
                              'queryParams?': 'unknown[]',
                              'headers?': 'unknown[]',
                              'method?':
                                "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                              'url?': 'string',
                              'body?': 'string',
                            }),
                            'timeout?': 'number >= 1 & number <= 120',
                            'proxyCredentialsId?': 'string',
                          }),
                        }),
                      ),
                    ).or(ZapierSchema),
                  ),
                ).or(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        id: 'string',
                                                        'outgoingEdgeId?': 'string',
                                                        type: "'openai'",
                                                        'options?': type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      'baseUrl?': 'string',
                                                                      'apiVersion?': 'string',
                                                                      'credentialsId?': 'string',
                                                                      'action?': 'unknown',
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      'baseUrl?': 'string',
                                                                      'apiVersion?': 'string',
                                                                      'credentialsId?': 'string',
                                                                      action:
                                                                        "'Create chat completion'",
                                                                      'model?': 'string',
                                                                      'messages?': 'unknown[]',
                                                                      'tools?': 'unknown[]',
                                                                      'temperature?':
                                                                        'unknown | unknown',
                                                                      'responseMapping?':
                                                                        'unknown[]',
                                                                    }),
                                                                  ),
                                                                ).or(AskAssistantSchema),
                                                              ).or(AskModelSchema),
                                                            ).or(GenerateVariablesSchema),
                                                          ).or(
                                                            type({
                                                              'baseUrl?': 'string',
                                                              'apiVersion?': 'string',
                                                              'credentialsId?': 'string',
                                                              action: "'Create speech'",
                                                              'model?': 'string',
                                                              'input?': 'string',
                                                              'instructions?': 'string',
                                                              'voice?':
                                                                "'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'",
                                                              'saveUrlInVariableId?': 'string',
                                                            }),
                                                          ),
                                                        ).or(CreateTranscriptionSchema),
                                                      }),
                                                    ).or(CalComSchema),
                                                  ).or(ChatNodeSchema),
                                                ).or(QrCodeSchema),
                                              ).or(DifyAiSchema),
                                            ).or(MistralSchema),
                                          ).or(ElevenlabsSchema),
                                        ).or(AnthropicSchema),
                                      ).or(TogetherAiSchema),
                                    ).or(OpenRouterSchema),
                                  ).or(NocodbSchema),
                                ).or(SegmentSchema),
                              ).or(GroqSchema),
                            ).or(ZendeskSchema),
                          ).or(PosthogSchema),
                        ).or(PerplexitySchema),
                      ).or(DeepseekSchema),
                    ).or(BlinkSchema),
                  ).or(GmailSchema),
                ),
              ).array(),
            }),
          ).array(),
          'events?': type([
            type({
              id: 'string',
              'outgoingEdgeId?': 'string',
              graphCoordinates: type({ x: 'number', y: 'number' }),
              type: "'start'",
            }),
          ]),
          'theme?': type({
            'general?': type({
              'font?': type('string').or(
                type(GoogleSchema).or(
                  type({
                    type: "'Custom'",
                    'family?': 'string',
                    'css?': 'string',
                    'url?': type('string').describe('Deprecated, use `css` instead'),
                  }),
                ),
              ),
              'background?': type({ 'type?': "'Color' | 'Image' | 'None'", 'content?': 'string' }),
              'progressBar?': type({
                'isEnabled?': 'boolean',
                'color?': 'string',
                'backgroundColor?': 'string',
                'placement?': "'Top' | 'Bottom'",
                'thickness?': 'number',
                'position?': "'fixed' | 'absolute'",
              }),
            }),
            'chat?': type({
              'container?': type({
                'maxWidth?': 'string',
                'maxHeight?': 'string',
                'backgroundColor?': 'string',
                'color?': 'string',
                'blur?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
                'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                'border?': type({
                  'thickness?': 'number',
                  'color?': 'string',
                  'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                  'customRoundeness?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                }),
              }),
              'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
              'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
              'hostBubbles?': type({
                'backgroundColor?': 'string',
                'color?': 'string',
                'blur?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
                'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                'border?': type({
                  'thickness?': 'number',
                  'color?': 'string',
                  'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                  'customRoundeness?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                }),
              }),
              'guestBubbles?': type({
                'backgroundColor?': 'string',
                'color?': 'string',
                'blur?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
                'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                'border?': type({
                  'thickness?': 'number',
                  'color?': 'string',
                  'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                  'customRoundeness?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                }),
              }),
              'buttons?': type({
                'backgroundColor?': 'string',
                'color?': 'string',
                'blur?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
                'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                'border?': type({
                  'thickness?': 'number',
                  'color?': 'string',
                  'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                  'customRoundeness?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                }),
              }),
              'inputs?': type({
                'backgroundColor?': 'string',
                'color?': 'string',
                'blur?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
                'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                'border?': type({
                  'thickness?': 'number',
                  'color?': 'string',
                  'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                  'customRoundeness?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                }),
                'placeholderColor?': 'string',
              }),
              'roundness?': type("'none' | 'medium' | 'large'").describe(
                'Deprecated, use `container.border.roundeness` instead',
              ),
              'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
            }),
            'customCss?': 'string',
          }),
          'settings?': type({
            'general?': type({
              'isBrandingEnabled?': 'boolean',
              'isTypingEmulationEnabled?': 'boolean',
              'isInputPrefillEnabled?': 'boolean',
              'isHideQueryParamsEnabled?': 'boolean',
              'isNewResultOnRefreshEnabled?': 'boolean',
              'rememberUser?': type({ 'isEnabled?': 'boolean', 'storage?': "'session' | 'local'" }),
              'systemMessages?': type({
                'invalidMessage?': 'string',
                'botClosed?': 'string',
                'networkErrorTitle?': 'string',
                'networkErrorMessage?': 'string',
                'popupBlockedTitle?': 'string',
                'popupBlockedDescription?': 'string',
                'popupBlockedButtonLabel?': 'string',
                'fileUploadError?': 'string',
                'fileUploadSizeError?': 'string',
                'whatsAppPictureChoiceSelectLabel?': 'string',
              }),
            }),
            'typingEmulation?': type({
              'enabled?': 'boolean',
              'speed?': 'number',
              'maxDelay?': 'number',
              'delayBetweenBubbles?': 'number >= 0 & number <= 5',
              'isDisabledOnFirstMessage?': 'boolean',
            }),
            'metadata?': type({
              'title?': 'string',
              'description?': 'string',
              'imageUrl?': 'string',
              'favIconUrl?': 'string',
              'customHeadCode?': 'string',
              'googleTagManagerId?': 'string',
              'allowIndexing?': 'boolean',
            }),
            'whatsApp?': type({
              'isEnabled?': 'boolean',
              'startCondition?': type({
                'logicalOperator?': "'OR' | 'AND'",
                comparisons: type(
                  type({
                    id: 'string',
                    'comparisonOperator?':
                      "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                    'value?': 'string',
                  }),
                ).array(),
              }),
              'sessionExpiryTimeout?': type('number >= 0.01 & number <= 48').describe(
                'Expiration delay in hours after latest interaction',
              ),
              'errorAndMarketingStatusWebhookForwardUrl?': 'string.url',
              'isWebhookForwardingEnabled?': 'boolean',
              'webhookForwardingEventTypes?': type(
                "'all' | 'errorStatuses' | 'marketingStatuses'",
              ).array(),
            }),
            'publicShare?': type({ 'isEnabled?': 'boolean' }),
            'security?': type({ 'allowedOrigins?': 'string[]' }),
          }),
          'folderId?': 'string | null',
          'variables?': type(
            type({
              id: 'string',
              name: 'string',
              'isSessionVariable?': 'boolean',
              'value?': type(type('string').or(type('string | null').array())).or('null'),
            }),
          ).array(),
          'edges?': type(
            type({
              id: 'string',
              from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
                type({ eventId: 'string' }),
              ),
              to: type({ groupId: 'string', 'blockId?': 'string' }),
            }),
          ).array(),
          'resultsTablePreferences?': type(
            type({
              columnsOrder: 'string[]',
              columnsVisibility: type({ '[string]': 'boolean' }),
              columnsWidth: type({ '[string]': 'number' }),
            }),
          ).or('null'),
          'publicId?': 'string | null',
          'customDomain?': 'string | null',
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
                type({
                  typebot: type(
                    type({
                      version: "'6' | '6.1'",
                      id: 'string',
                      name: 'string',
                      events: type([
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          graphCoordinates: type({ x: 'number', y: 'number' }),
                          type: "'start'",
                        }),
                      ]),
                      groups: type(
                        type({
                          id: 'string',
                          title: 'string',
                          graphCoordinates: type({ x: 'number', y: 'number' }),
                          blocks: type(
                            type(
                              type(
                                type(
                                  type(
                                    type(StartSchema).or(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'text'",
                                                'content?': type({
                                                  'html?': 'string',
                                                  'richText?': type('unknown | null').array(),
                                                  'plainText?': 'string',
                                                }),
                                              }),
                                            ).or(ImageSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'video'",
                                              'content?': type({
                                                'url?': 'string',
                                                'id?': 'string',
                                                'type?':
                                                  "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                                'height?': 'unknown',
                                                'aspectRatio?': 'string',
                                                'maxWidth?': 'string',
                                                'queryParamsStr?': 'string',
                                                'areControlsDisplayed?': 'boolean',
                                                'isAutoplayEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'embed'",
                                            'content?': type({
                                              'url?': 'string',
                                              'height?': 'unknown',
                                              'waitForEvent?': type({
                                                'isEnabled?': 'unknown',
                                                'name?': 'unknown',
                                                'saveDataInVariableId?': 'unknown',
                                              }),
                                            }),
                                          }),
                                        ),
                                      ).or(AudioSchema),
                                    ),
                                  ).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(TextInputSchema).or(
                                                            EmailInputSchema,
                                                          ),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'number input'",
                                                            'options?': type({
                                                              'variableId?': 'string',
                                                              'labels?': type({
                                                                'placeholder?': 'unknown',
                                                                'button?': 'unknown',
                                                              }),
                                                              'min?': 'unknown',
                                                              'max?': 'unknown',
                                                              'step?': 'unknown',
                                                              'locale?':
                                                                type('string').and(
                                                                  /^[a-z]{2}(-[A-Z]{2})?$/,
                                                                ),
                                                              'style?':
                                                                "'decimal' | 'currency' | 'percent' | 'unit'",
                                                              'currency?': 'string',
                                                              'unit?': type.enumerated(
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
                                                              ),
                                                            }),
                                                          }),
                                                        ),
                                                      ).or(UrlInputSchema),
                                                    ).or(PhoneNumberInputSchema),
                                                  ).or(DateInputSchema),
                                                ).or(TimeInputSchema),
                                              ).or(PaymentInputSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'rating input'",
                                                'options?': type({
                                                  'variableId?': 'string',
                                                  'buttonType?': 'unknown | unknown',
                                                  'length?': 'number',
                                                  'startsAt?': 'unknown',
                                                  'labels?': type({
                                                    'left?': 'unknown',
                                                    'right?': 'unknown',
                                                    'button?': 'unknown',
                                                  }),
                                                  'customIcon?': type({
                                                    'isEnabled?': 'unknown',
                                                    'svg?': 'unknown',
                                                  }),
                                                  'isOneClickSubmitEnabled?': 'boolean',
                                                }),
                                              }),
                                            ),
                                          ).or(CardsSchema),
                                        ).or(ChoiceInputSchema),
                                      ).or(FileInputSchema),
                                    ).or(PictureChoiceInputSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(type(CodeSchema).or(RedirectSchema)).or(
                                                  SetVariableSchema,
                                                ),
                                              ).or(TypebotLinkSchema),
                                            ).or(WaitSchema),
                                          ).or(JumpSchema),
                                        ).or(ReturnSchema),
                                      ).or(ConditionSchema),
                                    ).or(AbTestSchema),
                                  ).or(WebhookSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(ChatwootSchema).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'Google Analytics'",
                                                    'options?': type({
                                                      'trackingId?': 'string',
                                                      'category?': 'string',
                                                      'action?': 'string',
                                                      'label?': 'string',
                                                      'value?': 'unknown',
                                                      'sendTo?': 'string',
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'OpenAI'",
                                                  'options?': type(
                                                    type(
                                                      type(
                                                        type({
                                                          'task?': 'unknown',
                                                          'credentialsId?': 'unknown',
                                                          'baseUrl?': 'unknown',
                                                          'apiVersion?': 'unknown',
                                                        }),
                                                      ).or(
                                                        type({
                                                          'task?': 'unknown',
                                                          'model?': 'unknown',
                                                          'messages?': 'unknown',
                                                          'advancedSettings?': 'unknown',
                                                          'responseMapping?': 'unknown',
                                                          'credentialsId?': 'unknown',
                                                          'baseUrl?': 'unknown',
                                                          'apiVersion?': 'unknown',
                                                        }),
                                                      ),
                                                    ).or(CreateImageSchema),
                                                  ).or(CreateSpeechSchema),
                                                }),
                                              ),
                                            ).or(EmailSchema),
                                          ).or(PixelSchema),
                                        ).or(GoogleSheetsSchema),
                                      ).or(MakeComSchema),
                                    ).or(PabblySchema),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: type("'Webhook'").describe(
                                        'Legacy name for HTTP Request block',
                                      ),
                                      'options?': type({
                                        'variablesForTest?': type('unknown | null').array(),
                                        'responseVariableMapping?': type('unknown | null').array(),
                                        'isCustomBody?': 'boolean',
                                        'isExecutedOnClient?': 'boolean',
                                        'webhook?': type({
                                          'queryParams?': 'unknown',
                                          'headers?': 'unknown',
                                          'method?': 'unknown',
                                          'url?': 'unknown',
                                          'body?': 'unknown',
                                        }),
                                        'timeout?': 'number >= 1 & number <= 120',
                                        'proxyCredentialsId?': 'string',
                                      }),
                                    }),
                                  ),
                                ).or(ZapierSchema),
                              ),
                            ).or(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type({
                                                                    id: 'string',
                                                                    'outgoingEdgeId?': 'string',
                                                                    type: "'openai'",
                                                                    'options?': type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type({
                                                                                  'baseUrl?':
                                                                                    'unknown',
                                                                                  'apiVersion?':
                                                                                    'unknown',
                                                                                  'credentialsId?':
                                                                                    'unknown',
                                                                                  'action?':
                                                                                    'unknown',
                                                                                }),
                                                                              ).or(
                                                                                type({
                                                                                  'baseUrl?':
                                                                                    'unknown',
                                                                                  'apiVersion?':
                                                                                    'unknown',
                                                                                  'credentialsId?':
                                                                                    'unknown',
                                                                                  'action?':
                                                                                    'unknown',
                                                                                  'model?':
                                                                                    'unknown',
                                                                                  'messages?':
                                                                                    'unknown',
                                                                                  'tools?':
                                                                                    'unknown',
                                                                                  'temperature?':
                                                                                    'unknown',
                                                                                  'responseMapping?':
                                                                                    'unknown',
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              AskAssistantSchema,
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              'baseUrl?': 'unknown',
                                                                              'apiVersion?':
                                                                                'unknown',
                                                                              'credentialsId?':
                                                                                'unknown',
                                                                              'action?': 'unknown',
                                                                              'model?': 'unknown',
                                                                              'message?': 'unknown',
                                                                              'instructions?':
                                                                                'unknown',
                                                                              'responseIdVariableId?':
                                                                                'unknown',
                                                                              'fileSearchVectorStoreIds?':
                                                                                'unknown',
                                                                              'fileSearchMaxNumResults?':
                                                                                'unknown',
                                                                              'fileSearchScoreThreshold?':
                                                                                'unknown',
                                                                              'webSearchEnabled?':
                                                                                'unknown',
                                                                              'codeInterpreterEnabled?':
                                                                                'unknown',
                                                                              'functions?':
                                                                                'unknown',
                                                                              'temperature?':
                                                                                'unknown',
                                                                              'responseMapping?':
                                                                                'unknown',
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            'baseUrl?': 'unknown',
                                                                            'apiVersion?':
                                                                              'unknown',
                                                                            'credentialsId?':
                                                                              'unknown',
                                                                            'action?': 'unknown',
                                                                            'model?': 'unknown',
                                                                            'prompt?': 'unknown',
                                                                            'variablesToExtract?':
                                                                              'unknown',
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'baseUrl?': 'unknown',
                                                                          'apiVersion?': 'unknown',
                                                                          'credentialsId?':
                                                                            'unknown',
                                                                          'action?': 'unknown',
                                                                          'model?': 'unknown',
                                                                          'input?': 'unknown',
                                                                          'instructions?':
                                                                            'unknown',
                                                                          'voice?': 'unknown',
                                                                          'saveUrlInVariableId?':
                                                                            'unknown',
                                                                        }),
                                                                      ),
                                                                    ).or(CreateTranscriptionSchema),
                                                                  }),
                                                                ).or(CalComSchema),
                                                              ).or(ChatNodeSchema),
                                                            ).or(QrCodeSchema),
                                                          ).or(
                                                            type({
                                                              id: 'string',
                                                              'outgoingEdgeId?': 'string',
                                                              type: "'dify-ai'",
                                                              'options?': type(
                                                                type(
                                                                  type({
                                                                    'credentialsId?': 'unknown',
                                                                    'action?': 'unknown',
                                                                  }),
                                                                ).or(
                                                                  type({
                                                                    'credentialsId?': 'unknown',
                                                                    'action?': 'unknown',
                                                                    'query?': 'unknown',
                                                                    'conversationVariableId?':
                                                                      'unknown',
                                                                    'user?': 'unknown',
                                                                    'inputs?': 'unknown',
                                                                    'responseMapping?': 'unknown',
                                                                  }),
                                                                ),
                                                              ).or(QueryKnowledgeBaseSchema),
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'mistral'",
                                                            'options?': type(
                                                              type(
                                                                type({
                                                                  'credentialsId?': 'unknown',
                                                                  'action?': 'unknown',
                                                                }),
                                                              ).or(
                                                                type({
                                                                  'credentialsId?': 'unknown',
                                                                  'action?': 'unknown',
                                                                  'model?': 'unknown',
                                                                  'messages?': 'unknown',
                                                                  'tools?': 'unknown',
                                                                  'temperature?': 'unknown',
                                                                  'responseMapping?': 'unknown',
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                                'model?': 'unknown',
                                                                'prompt?': 'unknown',
                                                                'variablesToExtract?': 'unknown',
                                                              }),
                                                            ),
                                                          }),
                                                        ),
                                                      ).or(ElevenlabsSchema),
                                                    ).or(
                                                      type({
                                                        id: 'string',
                                                        'outgoingEdgeId?': 'string',
                                                        type: "'anthropic'",
                                                        'options?': type(
                                                          type(
                                                            type({
                                                              'credentialsId?': 'unknown',
                                                              'action?': 'unknown',
                                                            }),
                                                          ).or(
                                                            type({
                                                              'credentialsId?': 'unknown',
                                                              'action?': 'unknown',
                                                              'model?': 'unknown',
                                                              'messages?': 'unknown',
                                                              'tools?': 'unknown',
                                                              'systemMessage?': 'unknown',
                                                              'temperature?': 'unknown',
                                                              'maxTokens?': 'unknown',
                                                              'responseMapping?': 'unknown',
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            'credentialsId?': 'unknown',
                                                            'action?': 'unknown',
                                                            'model?': 'unknown',
                                                            'prompt?': 'unknown',
                                                            'variablesToExtract?': 'unknown',
                                                          }),
                                                        ),
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'together-ai'",
                                                      'options?': type(
                                                        type({
                                                          'credentialsId?': 'unknown',
                                                          'action?': 'unknown',
                                                        }),
                                                      ).or(
                                                        type({
                                                          'credentialsId?': 'unknown',
                                                          'action?': 'unknown',
                                                          'model?': 'unknown',
                                                          'messages?': 'unknown',
                                                          'tools?': 'unknown',
                                                          'temperature?': 'unknown',
                                                          'responseMapping?': 'unknown',
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'open-router'",
                                                    'options?': type(
                                                      type({
                                                        'credentialsId?': 'unknown',
                                                        'action?': 'unknown',
                                                      }),
                                                    ).or(
                                                      type({
                                                        'credentialsId?': 'unknown',
                                                        'action?': 'unknown',
                                                        'model?': 'unknown',
                                                        'messages?': 'unknown',
                                                        'tools?': 'unknown',
                                                        'temperature?': 'unknown',
                                                        'responseMapping?': 'unknown',
                                                      }),
                                                    ),
                                                  }),
                                                ),
                                              ).or(NocodbSchema),
                                            ).or(SegmentSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'groq'",
                                              'options?': type(
                                                type({
                                                  'credentialsId?': 'unknown',
                                                  'action?': 'unknown',
                                                }),
                                              ).or(
                                                type({
                                                  'credentialsId?': 'unknown',
                                                  'action?': 'unknown',
                                                  'model?': 'unknown',
                                                  'messages?': 'unknown',
                                                  'tools?': 'unknown',
                                                  'temperature?': 'unknown',
                                                  'responseMapping?': 'unknown',
                                                }),
                                              ),
                                            }),
                                          ),
                                        ).or(ZendeskSchema),
                                      ).or(PosthogSchema),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'perplexity'",
                                        'options?': type(
                                          type({
                                            'credentialsId?': 'unknown',
                                            'action?': 'unknown',
                                          }),
                                        ).or(
                                          type({
                                            'credentialsId?': 'unknown',
                                            'action?': 'unknown',
                                            'model?': 'unknown',
                                            'messages?': 'unknown',
                                            'tools?': 'unknown',
                                            'temperature?': 'unknown',
                                            'responseMapping?': 'unknown',
                                          }),
                                        ),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'deepseek'",
                                      'options?': type(
                                        type({ 'credentialsId?': 'unknown', 'action?': 'unknown' }),
                                      ).or(
                                        type({
                                          'credentialsId?': 'unknown',
                                          'action?': 'unknown',
                                          'model?': 'unknown',
                                          'messages?': 'unknown',
                                          'tools?': 'unknown',
                                          'temperature?': 'unknown',
                                          'responseMapping?': 'unknown',
                                        }),
                                      ),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'blink'",
                                    'options?': type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              'credentialsId?': 'unknown',
                                              'action?': 'unknown',
                                            }),
                                          ).or(GetUsersSchema),
                                        ).or(
                                          type({
                                            'credentialsId?': 'unknown',
                                            'action?': 'unknown',
                                            'categoryId?': 'unknown',
                                            'ribbonColor?': 'unknown',
                                            'sections?': 'unknown',
                                            'allowComments?': 'unknown',
                                            'allowReactions?': 'unknown',
                                            'userIds?': 'unknown',
                                            'groupIds?': 'unknown',
                                            'pushNotification?': 'unknown',
                                            'responseMapping?': 'unknown',
                                          }),
                                        ),
                                      ).or(SendChatMessageSchema),
                                    ).or(
                                      type({
                                        'credentialsId?': 'unknown',
                                        'action?': 'unknown',
                                        'url?': 'unknown',
                                      }),
                                    ),
                                  }),
                                ),
                              ).or(GmailSchema),
                            ),
                          ).array(),
                        }),
                      ).array(),
                      edges: type(
                        type({
                          id: 'string',
                          from: type(
                            type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                          ).or(type({ eventId: 'string' })),
                          to: type({ groupId: 'string', 'blockId?': 'string' }),
                        }),
                      ).array(),
                      variables: type(
                        type({
                          id: 'string',
                          name: 'string',
                          'isSessionVariable?': 'boolean',
                          'value?': type(type('string').or(type('string | null').array())).or(
                            'null',
                          ),
                        }),
                      ).array(),
                      theme: type({
                        'general?': type({
                          'font?': type('string').or(
                            type(GoogleSchema).or(
                              type({
                                type: "'Custom'",
                                'family?': 'string',
                                'css?': 'string',
                                'url?': type('string').describe('Deprecated, use `css` instead'),
                              }),
                            ),
                          ),
                          'background?': type({
                            'type?': "'Color' | 'Image' | 'None'",
                            'content?': 'string',
                          }),
                          'progressBar?': type({
                            'isEnabled?': 'boolean',
                            'color?': 'string',
                            'backgroundColor?': 'string',
                            'placement?': "'Top' | 'Bottom'",
                            'thickness?': 'number',
                            'position?': "'fixed' | 'absolute'",
                          }),
                        }),
                        'chat?': type({
                          'container?': type({
                            'maxWidth?': 'string',
                            'maxHeight?': 'string',
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'hostBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'guestBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'buttons?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'inputs?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                            'placeholderColor?': 'string',
                          }),
                          'roundness?': type("'none' | 'medium' | 'large'").describe(
                            'Deprecated, use `container.border.roundeness` instead',
                          ),
                          'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                        }),
                        'customCss?': 'string',
                      }),
                      selectedThemeTemplateId: 'string | null',
                      settings: type({
                        'general?': type({
                          'isBrandingEnabled?': 'boolean',
                          'isTypingEmulationEnabled?': 'boolean',
                          'isInputPrefillEnabled?': 'boolean',
                          'isHideQueryParamsEnabled?': 'boolean',
                          'isNewResultOnRefreshEnabled?': 'boolean',
                          'rememberUser?': type({
                            'isEnabled?': 'boolean',
                            'storage?': "'session' | 'local'",
                          }),
                          'systemMessages?': type({
                            'invalidMessage?': 'string',
                            'botClosed?': 'string',
                            'networkErrorTitle?': 'string',
                            'networkErrorMessage?': 'string',
                            'popupBlockedTitle?': 'string',
                            'popupBlockedDescription?': 'string',
                            'popupBlockedButtonLabel?': 'string',
                            'fileUploadError?': 'string',
                            'fileUploadSizeError?': 'string',
                            'whatsAppPictureChoiceSelectLabel?': 'string',
                          }),
                        }),
                        'typingEmulation?': type({
                          'enabled?': 'boolean',
                          'speed?': 'number',
                          'maxDelay?': 'number',
                          'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                          'isDisabledOnFirstMessage?': 'boolean',
                        }),
                        'metadata?': type({
                          'title?': 'string',
                          'description?': 'string',
                          'imageUrl?': 'string',
                          'favIconUrl?': 'string',
                          'customHeadCode?': 'string',
                          'googleTagManagerId?': 'string',
                          'allowIndexing?': 'boolean',
                        }),
                        'whatsApp?': 'unknown',
                        'publicShare?': type({ 'isEnabled?': 'boolean' }),
                        'security?': type({ 'allowedOrigins?': 'string[]' }),
                      }),
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      updatedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      icon: 'string | null',
                      folderId: 'string | null',
                      publicId: 'string | null',
                      customDomain: 'string | null',
                      workspaceId: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      resultsTablePreferences: type(
                        type({
                          columnsOrder: 'string[]',
                          columnsVisibility: type({ '[string]': 'boolean' }),
                          columnsWidth: type({ '[string]': 'number' }),
                        }),
                      ).or('null'),
                      isArchived: 'boolean',
                      isClosed: 'boolean',
                      whatsAppCredentialsId: 'string | null',
                      riskLevel: 'number | null',
                      spaceId: 'string | null',
                    }),
                  ).or(
                    type({
                      version: "'3' | '4' | '5'",
                      id: 'string',
                      name: 'string',
                      events: 'null',
                      groups: type(
                        type({
                          id: 'string',
                          title: 'string',
                          graphCoordinates: type({ x: 'number', y: 'number' }),
                          blocks: type(
                            type(
                              type(
                                type(
                                  type(StartSchema).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'text'",
                                              'content?': type({
                                                'html?': 'string',
                                                'richText?': type('unknown | null').array(),
                                                'plainText?': 'string',
                                              }),
                                            }),
                                          ).or(ImageSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'video'",
                                            'content?': type({
                                              'url?': 'string',
                                              'id?': 'string',
                                              'type?':
                                                "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                              'height?': 'unknown',
                                              'aspectRatio?': 'string',
                                              'maxWidth?': 'string',
                                              'queryParamsStr?': 'string',
                                              'areControlsDisplayed?': 'boolean',
                                              'isAutoplayEnabled?': 'boolean',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'embed'",
                                          'content?': type({
                                            'url?': 'string',
                                            'height?': 'unknown',
                                            'waitForEvent?': type({
                                              'isEnabled?': 'unknown',
                                              'name?': 'unknown',
                                              'saveDataInVariableId?': 'unknown',
                                            }),
                                          }),
                                        }),
                                      ),
                                    ).or(AudioSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(TextInputSchema).or(EmailInputSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'number input'",
                                                          'options?': type({
                                                            'variableId?': 'string',
                                                            'labels?': type({
                                                              'placeholder?': 'unknown',
                                                              'button?': 'unknown',
                                                            }),
                                                            'min?': 'unknown',
                                                            'max?': 'unknown',
                                                            'step?': 'unknown',
                                                            'locale?':
                                                              type('string').and(
                                                                /^[a-z]{2}(-[A-Z]{2})?$/,
                                                              ),
                                                            'style?':
                                                              "'decimal' | 'currency' | 'percent' | 'unit'",
                                                            'currency?': 'string',
                                                            'unit?': type.enumerated(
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
                                                            ),
                                                          }),
                                                        }),
                                                      ),
                                                    ).or(UrlInputSchema),
                                                  ).or(PhoneNumberInputSchema),
                                                ).or(DateInputSchema),
                                              ).or(TimeInputSchema),
                                            ).or(PaymentInputSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'rating input'",
                                              'options?': type({
                                                'variableId?': 'string',
                                                'buttonType?': 'unknown | unknown',
                                                'length?': 'number',
                                                'startsAt?': 'unknown',
                                                'labels?': type({
                                                  'left?': 'unknown',
                                                  'right?': 'unknown',
                                                  'button?': 'unknown',
                                                }),
                                                'customIcon?': type({
                                                  'isEnabled?': 'unknown',
                                                  'svg?': 'unknown',
                                                }),
                                                'isOneClickSubmitEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(CardsSchema),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'choice input'",
                                          items: type(
                                            type({
                                              'id?': 'unknown',
                                              'blockId?': 'unknown',
                                              'outgoingEdgeId?': 'unknown',
                                              'content?': 'unknown',
                                              'value?': 'unknown',
                                              'displayCondition?': 'unknown',
                                            }),
                                          ).array(),
                                          'options?': type({
                                            'variableId?': 'string',
                                            'isMultipleChoice?': 'boolean',
                                            'buttonLabel?': 'string',
                                            'dynamicVariableId?': 'string',
                                            'isSearchable?': 'boolean',
                                            'searchInputPlaceholder?': 'string',
                                            'areInitialSearchButtonsVisible?': 'boolean',
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'file input'",
                                        'options?': type({
                                          'variableId?': 'string',
                                          'isRequired?': 'boolean',
                                          'isMultipleAllowed?': 'boolean',
                                          'labels?': type({
                                            'placeholder?': 'unknown',
                                            'button?': 'unknown',
                                            'clear?': 'unknown',
                                            'skip?': 'unknown',
                                            'success?': 'unknown',
                                          }),
                                          'allowedFileTypes?': type({
                                            'isEnabled?': 'unknown',
                                            'types?': 'unknown',
                                          }),
                                          'capture?': "'environment' | 'user'",
                                          'sizeLimit?': 'number',
                                          'visibility?': "'Auto' | 'Public' | 'Private'",
                                        }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'picture choice input'",
                                      items: type(
                                        type({
                                          'id?': 'unknown',
                                          'blockId?': 'unknown',
                                          'outgoingEdgeId?': 'unknown',
                                          'pictureSrc?': 'unknown',
                                          'title?': 'unknown',
                                          'description?': 'unknown',
                                          'value?': 'unknown',
                                          'displayCondition?': 'unknown',
                                        }),
                                      ).array(),
                                      'options?': type({
                                        'variableId?': 'string',
                                        'isMultipleChoice?': 'boolean',
                                        'isSearchable?': 'boolean',
                                        'buttonLabel?': 'string',
                                        'searchInputPlaceholder?': 'string',
                                        'dynamicItems?': type({
                                          'isEnabled?': 'unknown',
                                          'titlesVariableId?': 'unknown',
                                          'descriptionsVariableId?': 'unknown',
                                          'pictureSrcsVariableId?': 'unknown',
                                        }),
                                      }),
                                    }),
                                  ),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(type(CodeSchema).or(RedirectSchema)).or(
                                              SetVariableSchema,
                                            ),
                                          ).or(TypebotLinkSchema),
                                        ).or(WaitSchema),
                                      ).or(JumpSchema),
                                    ).or(ReturnSchema),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'Condition'",
                                      items: type(
                                        type({
                                          'id?': 'unknown',
                                          'blockId?': 'unknown',
                                          'outgoingEdgeId?': 'unknown',
                                          'content?': 'unknown',
                                        }),
                                      ).array(),
                                      'options?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'AB test'",
                                    items: type([
                                      type({
                                        'id?': 'unknown',
                                        'blockId?': 'unknown',
                                        'outgoingEdgeId?': 'unknown',
                                        'path?': 'unknown',
                                      }),
                                      type({
                                        'id?': 'unknown',
                                        'blockId?': 'unknown',
                                        'outgoingEdgeId?': 'unknown',
                                        'path?': 'unknown',
                                      }),
                                    ]),
                                    'options?': type({
                                      'aPercent?': 'number >= 0 & number <= 100',
                                    }),
                                  }),
                                ),
                              ),
                            ).or(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(ChatwootSchema).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'Google Analytics'",
                                                  'options?': type({
                                                    'trackingId?': 'string',
                                                    'category?': 'string',
                                                    'action?': 'string',
                                                    'label?': 'string',
                                                    'value?': 'unknown',
                                                    'sendTo?': 'string',
                                                  }),
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'OpenAI'",
                                                'options?': type(
                                                  type(
                                                    type(
                                                      type({
                                                        'task?': 'unknown',
                                                        'credentialsId?': 'unknown',
                                                        'baseUrl?': 'unknown',
                                                        'apiVersion?': 'unknown',
                                                      }),
                                                    ).or(
                                                      type({
                                                        'task?': 'unknown',
                                                        'model?': 'unknown',
                                                        'messages?': 'unknown',
                                                        'advancedSettings?': 'unknown',
                                                        'responseMapping?': 'unknown',
                                                        'credentialsId?': 'unknown',
                                                        'baseUrl?': 'unknown',
                                                        'apiVersion?': 'unknown',
                                                      }),
                                                    ),
                                                  ).or(CreateImageSchema),
                                                ).or(CreateSpeechSchema),
                                              }),
                                            ),
                                          ).or(EmailSchema),
                                        ).or(PixelSchema),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'Google Sheets'",
                                          'options?': type(
                                            type(
                                              type(
                                                type({
                                                  'credentialsId?': 'unknown',
                                                  'sheetId?': 'unknown',
                                                  'spreadsheetId?': 'unknown',
                                                  'action?': 'unknown',
                                                  'referenceCell?': 'unknown',
                                                  'filter?': 'unknown',
                                                  'cellsToExtract?': 'unknown',
                                                  'totalRowsToExtract?': 'unknown',
                                                }),
                                              ).or(InsertARowSchema),
                                            ).or(
                                              type({
                                                'credentialsId?': 'unknown',
                                                'sheetId?': 'unknown',
                                                'spreadsheetId?': 'unknown',
                                                'action?': 'unknown',
                                                'cellsToUpsert?': 'unknown',
                                                'referenceCell?': 'unknown',
                                                'filter?': 'unknown',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'credentialsId?': 'unknown',
                                              'sheetId?': 'unknown',
                                              'spreadsheetId?': 'unknown',
                                              'action?': 'unknown',
                                            }),
                                          ),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'Make.com'",
                                        'options?': type({
                                          'variablesForTest?': type('unknown | null').array(),
                                          'responseVariableMapping?':
                                            type('unknown | null').array(),
                                          'isCustomBody?': 'boolean',
                                          'isExecutedOnClient?': 'boolean',
                                          'webhook?': type({
                                            'id?': 'unknown',
                                            'queryParams?': 'unknown',
                                            'headers?': 'unknown',
                                            'method?': 'unknown',
                                            'url?': 'unknown',
                                            'body?': 'unknown',
                                          }),
                                          'timeout?': 'number >= 1 & number <= 120',
                                          'proxyCredentialsId?': 'string',
                                        }),
                                        'webhookId?': 'string',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'Pabbly'",
                                      'options?': type({
                                        'variablesForTest?': type('unknown | null').array(),
                                        'responseVariableMapping?': type('unknown | null').array(),
                                        'isCustomBody?': 'boolean',
                                        'isExecutedOnClient?': 'boolean',
                                        'webhook?': type({
                                          'id?': 'unknown',
                                          'queryParams?': 'unknown',
                                          'headers?': 'unknown',
                                          'method?': 'unknown',
                                          'url?': 'unknown',
                                          'body?': 'unknown',
                                        }),
                                        'timeout?': 'number >= 1 & number <= 120',
                                        'proxyCredentialsId?': 'string',
                                      }),
                                      'webhookId?': 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: type("'Webhook'").describe(
                                      'Legacy name for HTTP Request block',
                                    ),
                                    'options?': type({
                                      'variablesForTest?': type('unknown | null').array(),
                                      'responseVariableMapping?': type('unknown | null').array(),
                                      'isCustomBody?': 'boolean',
                                      'isExecutedOnClient?': 'boolean',
                                      'webhook?': type({
                                        'id?': 'unknown',
                                        'queryParams?': 'unknown',
                                        'headers?': 'unknown',
                                        'method?': 'unknown',
                                        'url?': 'unknown',
                                        'body?': 'unknown',
                                      }),
                                      'timeout?': 'number >= 1 & number <= 120',
                                      'proxyCredentialsId?': 'string',
                                    }),
                                    'webhookId?': 'string',
                                  }),
                                ),
                              ).or(
                                type({
                                  id: 'string',
                                  'outgoingEdgeId?': 'string',
                                  type: "'Zapier'",
                                  'options?': type({
                                    'variablesForTest?': type('unknown | null').array(),
                                    'responseVariableMapping?': type('unknown | null').array(),
                                    'isCustomBody?': 'boolean',
                                    'isExecutedOnClient?': 'boolean',
                                    'webhook?': type({
                                      'id?': 'unknown',
                                      'queryParams?': 'unknown',
                                      'headers?': 'unknown',
                                      'method?': 'unknown',
                                      'url?': 'unknown',
                                      'body?': 'unknown',
                                    }),
                                    'timeout?': 'number >= 1 & number <= 120',
                                    'proxyCredentialsId?': 'string',
                                  }),
                                  'webhookId?': 'string',
                                }),
                              ),
                            ),
                          ).array(),
                        }),
                      ).array(),
                      edges: type(
                        type({
                          id: 'string',
                          from: type(
                            type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                          ).or(type({ eventId: 'string' })),
                          to: type({ groupId: 'string', 'blockId?': 'string' }),
                        }),
                      ).array(),
                      variables: type(
                        type({
                          id: 'string',
                          name: 'string',
                          'isSessionVariable?': 'boolean',
                          'value?': type(type('string').or(type('string | null').array())).or(
                            'null',
                          ),
                        }),
                      ).array(),
                      theme: type({
                        'general?': type({
                          'font?': type('string').or(
                            type(GoogleSchema).or(
                              type({
                                type: "'Custom'",
                                'family?': 'string',
                                'css?': 'string',
                                'url?': type('string').describe('Deprecated, use `css` instead'),
                              }),
                            ),
                          ),
                          'background?': type({
                            'type?': "'Color' | 'Image' | 'None'",
                            'content?': 'string',
                          }),
                          'progressBar?': type({
                            'isEnabled?': 'boolean',
                            'color?': 'string',
                            'backgroundColor?': 'string',
                            'placement?': "'Top' | 'Bottom'",
                            'thickness?': 'number',
                            'position?': "'fixed' | 'absolute'",
                          }),
                        }),
                        'chat?': type({
                          'container?': type({
                            'maxWidth?': 'string',
                            'maxHeight?': 'string',
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'hostBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'guestBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'buttons?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'inputs?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                            'placeholderColor?': 'string',
                          }),
                          'roundness?': type("'none' | 'medium' | 'large'").describe(
                            'Deprecated, use `container.border.roundeness` instead',
                          ),
                          'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                        }),
                        'customCss?': 'string',
                      }),
                      selectedThemeTemplateId: 'string | null',
                      settings: type({
                        'general?': type({
                          'isBrandingEnabled?': 'boolean',
                          'isTypingEmulationEnabled?': 'boolean',
                          'isInputPrefillEnabled?': 'boolean',
                          'isHideQueryParamsEnabled?': 'boolean',
                          'isNewResultOnRefreshEnabled?': 'boolean',
                          'rememberUser?': type({
                            'isEnabled?': 'boolean',
                            'storage?': "'session' | 'local'",
                          }),
                          'systemMessages?': type({
                            'invalidMessage?': 'string',
                            'botClosed?': 'string',
                            'networkErrorTitle?': 'string',
                            'networkErrorMessage?': 'string',
                            'popupBlockedTitle?': 'string',
                            'popupBlockedDescription?': 'string',
                            'popupBlockedButtonLabel?': 'string',
                            'fileUploadError?': 'string',
                            'fileUploadSizeError?': 'string',
                            'whatsAppPictureChoiceSelectLabel?': 'string',
                          }),
                        }),
                        'typingEmulation?': type({
                          'enabled?': 'boolean',
                          'speed?': 'number',
                          'maxDelay?': 'number',
                          'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                          'isDisabledOnFirstMessage?': 'boolean',
                        }),
                        'metadata?': type({
                          'title?': 'string',
                          'description?': 'string',
                          'imageUrl?': 'string',
                          'favIconUrl?': 'string',
                          'customHeadCode?': 'string',
                          'googleTagManagerId?': 'string',
                          'allowIndexing?': 'boolean',
                        }),
                        'whatsApp?': 'unknown',
                        'publicShare?': type({ 'isEnabled?': 'boolean' }),
                        'security?': type({ 'allowedOrigins?': 'string[]' }),
                      }),
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      updatedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      icon: 'string | null',
                      folderId: 'string | null',
                      publicId: 'string | null',
                      customDomain: 'string | null',
                      workspaceId: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      resultsTablePreferences: type(
                        type({
                          columnsOrder: 'string[]',
                          columnsVisibility: type({ '[string]': 'boolean' }),
                          columnsWidth: type({ '[string]': 'number' }),
                        }),
                      ).or('null'),
                      isArchived: 'boolean',
                      isClosed: 'boolean',
                      whatsAppCredentialsId: 'string | null',
                      riskLevel: 'number | null',
                      spaceId: 'string | null',
                    }),
                  ),
                  currentUserMode: "'guest' | 'read' | 'write'",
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'query',
      type({
        'migrateToLatestVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If enabled, the typebot will be converted to the latest schema version'),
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
          content: { 'application/json': { schema: resolver(type({ message: "'success'" })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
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
                type({
                  typebot: type({
                    version: "'6' | '6.1'",
                    id: 'string',
                    name: 'string',
                    events: type([
                      type({
                        id: 'string',
                        'outgoingEdgeId?': 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        type: "'start'",
                      }),
                    ]),
                    groups: type(
                      type({
                        id: 'string',
                        title: 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        blocks: type(
                          type(
                            type(
                              type(
                                type(
                                  type(StartSchema).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'text'",
                                              'content?': type({
                                                'html?': 'string',
                                                'richText?': type('unknown | null').array(),
                                                'plainText?': 'string',
                                              }),
                                            }),
                                          ).or(ImageSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'video'",
                                            'content?': type({
                                              'url?': 'string',
                                              'id?': 'string',
                                              'type?':
                                                "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                              'height?': 'unknown',
                                              'aspectRatio?': 'string',
                                              'maxWidth?': 'string',
                                              'queryParamsStr?': 'string',
                                              'areControlsDisplayed?': 'boolean',
                                              'isAutoplayEnabled?': 'boolean',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'embed'",
                                          'content?': type({
                                            'url?': 'string',
                                            'height?': 'unknown',
                                            'waitForEvent?': type({
                                              'isEnabled?': 'boolean',
                                              'name?': 'string',
                                              'saveDataInVariableId?': 'string',
                                            }),
                                          }),
                                        }),
                                      ),
                                    ).or(AudioSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(TextInputSchema).or(EmailInputSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'number input'",
                                                          'options?': type({
                                                            'variableId?': 'string',
                                                            'labels?': type({
                                                              'placeholder?': 'string',
                                                              'button?': 'string',
                                                            }),
                                                            'min?': 'unknown',
                                                            'max?': 'unknown',
                                                            'step?': 'unknown',
                                                            'locale?':
                                                              type('string').and(
                                                                /^[a-z]{2}(-[A-Z]{2})?$/,
                                                              ),
                                                            'style?':
                                                              "'decimal' | 'currency' | 'percent' | 'unit'",
                                                            'currency?': 'string',
                                                            'unit?': type.enumerated(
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
                                                            ),
                                                          }),
                                                        }),
                                                      ),
                                                    ).or(UrlInputSchema),
                                                  ).or(PhoneNumberInputSchema),
                                                ).or(DateInputSchema),
                                              ).or(TimeInputSchema),
                                            ).or(PaymentInputSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'rating input'",
                                              'options?': type({
                                                'variableId?': 'string',
                                                'buttonType?': "'Icons' | 'Numbers'",
                                                'length?': 'number',
                                                'startsAt?': 'unknown',
                                                'labels?': type({
                                                  'left?': 'string',
                                                  'right?': 'string',
                                                  'button?': 'string',
                                                }),
                                                'customIcon?': type({
                                                  'isEnabled?': 'boolean',
                                                  'svg?': 'string',
                                                }),
                                                'isOneClickSubmitEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(CardsSchema),
                                      ).or(ChoiceInputSchema),
                                    ).or(FileInputSchema),
                                  ).or(PictureChoiceInputSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(CodeSchema).or(RedirectSchema)).or(
                                                SetVariableSchema,
                                              ),
                                            ).or(TypebotLinkSchema),
                                          ).or(WaitSchema),
                                        ).or(JumpSchema),
                                      ).or(ReturnSchema),
                                    ).or(ConditionSchema),
                                  ).or(AbTestSchema),
                                ).or(WebhookSchema),
                              ),
                            ).or(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(ChatwootSchema).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'Google Analytics'",
                                                  'options?': type({
                                                    'trackingId?': 'string',
                                                    'category?': 'string',
                                                    'action?': 'string',
                                                    'label?': 'string',
                                                    'value?': 'unknown',
                                                    'sendTo?': 'string',
                                                  }),
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'OpenAI'",
                                                'options?': type(
                                                  type(
                                                    type(
                                                      type({
                                                        'task?': 'unknown',
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        task: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'advancedSettings?': type({
                                                          'temperature?': 'unknown',
                                                        }),
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ),
                                                  ).or(CreateImageSchema),
                                                ).or(CreateSpeechSchema),
                                              }),
                                            ),
                                          ).or(EmailSchema),
                                        ).or(PixelSchema),
                                      ).or(GoogleSheetsSchema),
                                    ).or(MakeComSchema),
                                  ).or(PabblySchema),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: type("'Webhook'").describe(
                                      'Legacy name for HTTP Request block',
                                    ),
                                    'options?': type({
                                      'variablesForTest?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'value?': 'unknown',
                                        }),
                                      ).array(),
                                      'responseVariableMapping?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'bodyPath?': 'unknown',
                                        }),
                                      ).array(),
                                      'isCustomBody?': 'boolean',
                                      'isExecutedOnClient?': 'boolean',
                                      'webhook?': type({
                                        'queryParams?': type('unknown | null').array(),
                                        'headers?': type('unknown | null').array(),
                                        'method?':
                                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                        'url?': 'string',
                                        'body?': 'string',
                                      }),
                                      'timeout?': 'number >= 1 & number <= 120',
                                      'proxyCredentialsId?': 'string',
                                    }),
                                  }),
                                ),
                              ).or(ZapierSchema),
                            ),
                          ).or(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type({
                                                                  id: 'string',
                                                                  'outgoingEdgeId?': 'string',
                                                                  type: "'openai'",
                                                                  'options?': type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                'action?':
                                                                                  'unknown',
                                                                              }),
                                                                            ).or(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                action:
                                                                                  "'Create chat completion'",
                                                                                'model?': 'string',
                                                                                'messages?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'tools?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'temperature?':
                                                                                  'unknown',
                                                                                'responseMapping?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                              }),
                                                                            ),
                                                                          ).or(AskAssistantSchema),
                                                                        ).or(
                                                                          type({
                                                                            'baseUrl?': 'string',
                                                                            'apiVersion?': 'string',
                                                                            'credentialsId?':
                                                                              'string',
                                                                            action: "'Ask Model'",
                                                                            'model?': 'string',
                                                                            'message?': 'string',
                                                                            'instructions?':
                                                                              'string',
                                                                            'responseIdVariableId?':
                                                                              'string',
                                                                            'fileSearchVectorStoreIds?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'fileSearchMaxNumResults?':
                                                                              'unknown',
                                                                            'fileSearchScoreThreshold?':
                                                                              'unknown',
                                                                            'webSearchEnabled?':
                                                                              'boolean',
                                                                            'codeInterpreterEnabled?':
                                                                              'boolean',
                                                                            'functions?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'temperature?':
                                                                              'unknown',
                                                                            'responseMapping?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'baseUrl?': 'string',
                                                                          'apiVersion?': 'string',
                                                                          'credentialsId?':
                                                                            'string',
                                                                          action:
                                                                            "'Generate variables'",
                                                                          'model?': 'string',
                                                                          'prompt?': 'string',
                                                                          'variablesToExtract?':
                                                                            type(
                                                                              'unknown | null',
                                                                            ).array(),
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'baseUrl?': 'string',
                                                                        'apiVersion?': 'string',
                                                                        'credentialsId?': 'string',
                                                                        action: "'Create speech'",
                                                                        'model?': 'string',
                                                                        'input?': 'string',
                                                                        'instructions?': 'string',
                                                                        'voice?':
                                                                          "'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'",
                                                                        'saveUrlInVariableId?':
                                                                          'string',
                                                                      }),
                                                                    ),
                                                                  ).or(CreateTranscriptionSchema),
                                                                }),
                                                              ).or(CalComSchema),
                                                            ).or(ChatNodeSchema),
                                                          ).or(QrCodeSchema),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'dify-ai'",
                                                            'options?': type(
                                                              type(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  'action?': 'unknown',
                                                                }),
                                                              ).or(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  action: "'Create Chat Message'",
                                                                  'query?': 'string',
                                                                  'conversationVariableId?':
                                                                    'string',
                                                                  'user?': 'string',
                                                                  'inputs?':
                                                                    type('unknown | null').array(),
                                                                  'responseMapping?': 'unknown',
                                                                }),
                                                              ),
                                                            ).or(QueryKnowledgeBaseSchema),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'mistral'",
                                                          'options?': type(
                                                            type(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                'action?': 'unknown',
                                                              }),
                                                            ).or(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                action: "'Create chat completion'",
                                                                'model?': 'string',
                                                                'messages?':
                                                                  type('unknown | null').array(),
                                                                'tools?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
                                                            }),
                                                          ),
                                                        }),
                                                      ),
                                                    ).or(ElevenlabsSchema),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'anthropic'",
                                                      'options?': type(
                                                        type(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            'action?': 'unknown',
                                                          }),
                                                        ).or(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            action: "'Create Chat Message'",
                                                            'model?': 'string',
                                                            'messages?':
                                                              type('unknown | null').array(),
                                                            'tools?':
                                                              type('unknown | null').array(),
                                                            'systemMessage?': 'string',
                                                            'temperature?': 'unknown',
                                                            'maxTokens?': 'unknown',
                                                            'responseMapping?':
                                                              type('unknown | null').array(),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'credentialsId?': 'string',
                                                          action: "'Generate variables'",
                                                          'model?': 'string',
                                                          'prompt?': 'string',
                                                          'variablesToExtract?':
                                                            type('unknown | null').array(),
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'together-ai'",
                                                    'options?': type(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        'action?': 'unknown',
                                                      }),
                                                    ).or(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        action: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'tools?': type('unknown | null').array(),
                                                        'temperature?': 'unknown',
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                      }),
                                                    ),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'open-router'",
                                                  'options?': type(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      'action?': 'unknown',
                                                    }),
                                                  ).or(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      action: "'Create chat completion'",
                                                      'model?': 'string',
                                                      'messages?': type('unknown | null').array(),
                                                      'tools?': type('unknown | null').array(),
                                                      'temperature?': 'unknown',
                                                      'responseMapping?':
                                                        type('unknown | null').array(),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                            ).or(NocodbSchema),
                                          ).or(SegmentSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'groq'",
                                            'options?': type(
                                              type({
                                                'credentialsId?': 'string',
                                                'action?': 'unknown',
                                              }),
                                            ).or(
                                              type({
                                                'credentialsId?': 'string',
                                                action: "'Create chat completion'",
                                                'model?': 'string',
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'temperature?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          }),
                                        ),
                                      ).or(ZendeskSchema),
                                    ).or(PosthogSchema),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'perplexity'",
                                      'options?': type(
                                        type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Create chat completion'",
                                          'model?': 'string',
                                          'messages?': type('unknown | null').array(),
                                          'tools?': type('unknown | null').array(),
                                          'temperature?': 'unknown',
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'deepseek'",
                                    'options?': type(
                                      type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                    ).or(
                                      type({
                                        'credentialsId?': 'string',
                                        action: "'Create chat completion'",
                                        'model?': 'string',
                                        'messages?': type('unknown | null').array(),
                                        'tools?': type('unknown | null').array(),
                                        'temperature?': 'unknown',
                                        'responseMapping?': type('unknown | null').array(),
                                      }),
                                    ),
                                  }),
                                ),
                              ).or(
                                type({
                                  id: 'string',
                                  'outgoingEdgeId?': 'string',
                                  type: "'blink'",
                                  'options?': type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            'credentialsId?': 'string',
                                            'action?': 'unknown',
                                          }),
                                        ).or(GetUsersSchema),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Send Feed Event'",
                                          'categoryId?': 'string',
                                          'ribbonColor?': 'string',
                                          'sections?': type('unknown | null').array(),
                                          'allowComments?': 'boolean',
                                          'allowReactions?': 'boolean',
                                          'userIds?': type('unknown | null').array(),
                                          'groupIds?': type('unknown | null').array(),
                                          'pushNotification?': type({
                                            'title?': 'unknown',
                                            'text?': 'unknown',
                                          }),
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    ).or(SendChatMessageSchema),
                                  ).or(
                                    type({
                                      'credentialsId?': 'string',
                                      action: "'Redirect'",
                                      'url?': 'string',
                                    }),
                                  ),
                                }),
                              ),
                            ).or(GmailSchema),
                          ),
                        ).array(),
                      }),
                    ).array(),
                    edges: type(
                      type({
                        id: 'string',
                        from: type(
                          type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                        ).or(type({ eventId: 'string' })),
                        to: type({ groupId: 'string', 'blockId?': 'string' }),
                      }),
                    ).array(),
                    variables: type(
                      type({
                        id: 'string',
                        name: 'string',
                        'isSessionVariable?': 'boolean',
                        'value?': type(type('string').or(type('string | null').array())).or('null'),
                      }),
                    ).array(),
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    selectedThemeTemplateId: 'string | null',
                    settings: type({
                      'general?': type({
                        'isBrandingEnabled?': 'boolean',
                        'isTypingEmulationEnabled?': 'boolean',
                        'isInputPrefillEnabled?': 'boolean',
                        'isHideQueryParamsEnabled?': 'boolean',
                        'isNewResultOnRefreshEnabled?': 'boolean',
                        'rememberUser?': type({
                          'isEnabled?': 'boolean',
                          'storage?': "'session' | 'local'",
                        }),
                        'systemMessages?': type({
                          'invalidMessage?': 'string',
                          'botClosed?': 'string',
                          'networkErrorTitle?': 'string',
                          'networkErrorMessage?': 'string',
                          'popupBlockedTitle?': 'string',
                          'popupBlockedDescription?': 'string',
                          'popupBlockedButtonLabel?': 'string',
                          'fileUploadError?': 'string',
                          'fileUploadSizeError?': 'string',
                          'whatsAppPictureChoiceSelectLabel?': 'string',
                        }),
                      }),
                      'typingEmulation?': type({
                        'enabled?': 'boolean',
                        'speed?': 'number',
                        'maxDelay?': 'number',
                        'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                        'isDisabledOnFirstMessage?': 'boolean',
                      }),
                      'metadata?': type({
                        'title?': 'string',
                        'description?': 'string',
                        'imageUrl?': 'string',
                        'favIconUrl?': 'string',
                        'customHeadCode?': 'string',
                        'googleTagManagerId?': 'string',
                        'allowIndexing?': 'boolean',
                      }),
                      'whatsApp?': 'unknown',
                      'publicShare?': type({ 'isEnabled?': 'boolean' }),
                      'security?': type({ 'allowedOrigins?': 'string[]' }),
                    }),
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    icon: 'string | null',
                    folderId: 'string | null',
                    publicId: 'string | null',
                    customDomain: 'string | null',
                    workspaceId: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    resultsTablePreferences: type(
                      type({
                        columnsOrder: 'string[]',
                        columnsVisibility: type({ '[string]': 'boolean' }),
                        columnsWidth: type({ '[string]': 'number' }),
                      }),
                    ).or('null'),
                    isArchived: 'boolean',
                    isClosed: 'boolean',
                    whatsAppCredentialsId: 'string | null',
                    riskLevel: 'number | null',
                    spaceId: 'string | null',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'json',
      type({
        typebot: type(
          type({
            'version?': "'6' | '6.1'",
            'name?': 'string',
            'icon?': 'string | null',
            'selectedThemeTemplateId?': 'string | null',
            'groups?': type(
              type({
                id: 'string',
                title: 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                blocks: type(
                  type(
                    type(
                      type(
                        type(
                          type(StartSchema).or(
                            type(
                              type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(
                                EmbedSchema,
                              ),
                            ).or(AudioSchema),
                          ),
                        ).or(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(TextInputSchema).or(EmailInputSchema)).or(
                                                NumberInputSchema,
                                              ),
                                            ).or(UrlInputSchema),
                                          ).or(PhoneNumberInputSchema),
                                        ).or(DateInputSchema),
                                      ).or(TimeInputSchema),
                                    ).or(PaymentInputSchema),
                                  ).or(RatingInputSchema),
                                ).or(CardsSchema),
                              ).or(ChoiceInputSchema),
                            ).or(FileInputSchema),
                          ).or(PictureChoiceInputSchema),
                        ),
                      ).or(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(type(CodeSchema).or(RedirectSchema)).or(
                                        SetVariableSchema,
                                      ),
                                    ).or(TypebotLinkSchema),
                                  ).or(WaitSchema),
                                ).or(JumpSchema),
                              ).or(ReturnSchema),
                            ).or(ConditionSchema),
                          ).or(AbTestSchema),
                        ).or(WebhookSchema),
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(
                                      OpenaiSchema,
                                    ),
                                  ).or(EmailSchema),
                                ).or(PixelSchema),
                              ).or(GoogleSheetsSchema),
                            ).or(MakeComSchema),
                          ).or(PabblySchema),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
                            'options?': type({
                              'variablesForTest?': 'unknown[]',
                              'responseVariableMapping?': 'unknown[]',
                              'isCustomBody?': 'boolean',
                              'isExecutedOnClient?': 'boolean',
                              'webhook?': type({
                                'queryParams?': 'unknown',
                                'headers?': 'unknown',
                                'method?': 'unknown',
                                'url?': 'unknown',
                                'body?': 'unknown',
                              }),
                              'timeout?': 'number >= 1 & number <= 120',
                              'proxyCredentialsId?': 'string',
                            }),
                          }),
                        ),
                      ).or(ZapierSchema),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'openai'",
                                                          'options?': type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type({
                                                                        'baseUrl?': 'unknown',
                                                                        'apiVersion?': 'unknown',
                                                                        'credentialsId?': 'unknown',
                                                                        'action?': 'unknown',
                                                                      }),
                                                                    ).or(
                                                                      type({
                                                                        'baseUrl?': 'unknown',
                                                                        'apiVersion?': 'unknown',
                                                                        'credentialsId?': 'unknown',
                                                                        'action?': 'unknown',
                                                                        'model?': 'unknown',
                                                                        'messages?': 'unknown',
                                                                        'tools?': 'unknown',
                                                                        'temperature?': 'unknown',
                                                                        'responseMapping?':
                                                                          'unknown',
                                                                      }),
                                                                    ),
                                                                  ).or(AskAssistantSchema),
                                                                ).or(AskModelSchema),
                                                              ).or(GenerateVariablesSchema),
                                                            ).or(
                                                              type({
                                                                'baseUrl?': 'unknown',
                                                                'apiVersion?': 'unknown',
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                                'model?': 'unknown',
                                                                'input?': 'unknown',
                                                                'instructions?': 'unknown',
                                                                'voice?': 'unknown',
                                                                'saveUrlInVariableId?': 'unknown',
                                                              }),
                                                            ),
                                                          ).or(CreateTranscriptionSchema),
                                                        }),
                                                      ).or(CalComSchema),
                                                    ).or(ChatNodeSchema),
                                                  ).or(QrCodeSchema),
                                                ).or(DifyAiSchema),
                                              ).or(MistralSchema),
                                            ).or(ElevenlabsSchema),
                                          ).or(AnthropicSchema),
                                        ).or(TogetherAiSchema),
                                      ).or(OpenRouterSchema),
                                    ).or(NocodbSchema),
                                  ).or(SegmentSchema),
                                ).or(GroqSchema),
                              ).or(ZendeskSchema),
                            ).or(PosthogSchema),
                          ).or(PerplexitySchema),
                        ).or(DeepseekSchema),
                      ).or(BlinkSchema),
                    ).or(GmailSchema),
                  ),
                ).array(),
              }),
            ).array(),
            'theme?': type({
              'general?': type({
                'font?': type('string').or(
                  type(GoogleSchema).or(
                    type({
                      type: "'Custom'",
                      'family?': 'string',
                      'css?': 'string',
                      'url?': type('string').describe('Deprecated, use `css` instead'),
                    }),
                  ),
                ),
                'background?': type({
                  'type?': "'Color' | 'Image' | 'None'",
                  'content?': 'string',
                }),
                'progressBar?': type({
                  'isEnabled?': 'boolean',
                  'color?': 'string',
                  'backgroundColor?': 'string',
                  'placement?': "'Top' | 'Bottom'",
                  'thickness?': 'number',
                  'position?': "'fixed' | 'absolute'",
                }),
              }),
              'chat?': type({
                'container?': type({
                  'maxWidth?': 'string',
                  'maxHeight?': 'string',
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'hostBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'guestBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'buttons?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'inputs?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                  'placeholderColor?': 'string',
                }),
                'roundness?': type("'none' | 'medium' | 'large'").describe(
                  'Deprecated, use `container.border.roundeness` instead',
                ),
                'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
              }),
              'customCss?': 'string',
            }),
            'settings?': type({
              'general?': type({
                'isBrandingEnabled?': 'boolean',
                'isTypingEmulationEnabled?': 'boolean',
                'isInputPrefillEnabled?': 'boolean',
                'isHideQueryParamsEnabled?': 'boolean',
                'isNewResultOnRefreshEnabled?': 'boolean',
                'rememberUser?': type({
                  'isEnabled?': 'boolean',
                  'storage?': "'session' | 'local'",
                }),
                'systemMessages?': type({
                  'invalidMessage?': 'string',
                  'botClosed?': 'string',
                  'networkErrorTitle?': 'string',
                  'networkErrorMessage?': 'string',
                  'popupBlockedTitle?': 'string',
                  'popupBlockedDescription?': 'string',
                  'popupBlockedButtonLabel?': 'string',
                  'fileUploadError?': 'string',
                  'fileUploadSizeError?': 'string',
                  'whatsAppPictureChoiceSelectLabel?': 'string',
                }),
              }),
              'typingEmulation?': type({
                'enabled?': 'boolean',
                'speed?': 'number',
                'maxDelay?': 'number',
                'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                'isDisabledOnFirstMessage?': 'boolean',
              }),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'imageUrl?': 'string',
                'favIconUrl?': 'string',
                'customHeadCode?': 'string',
                'googleTagManagerId?': 'string',
                'allowIndexing?': 'boolean',
              }),
              'whatsApp?': type({
                'isEnabled?': 'boolean',
                'startCondition?': type({
                  'logicalOperator?': "'OR' | 'AND'",
                  comparisons: type(
                    type({
                      id: 'string',
                      'comparisonOperator?':
                        "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                      'value?': 'string',
                    }),
                  ).array(),
                }),
                'sessionExpiryTimeout?': type('number >= 0.01 & number <= 48').describe(
                  'Expiration delay in hours after latest interaction',
                ),
                'errorAndMarketingStatusWebhookForwardUrl?': 'string.url',
                'isWebhookForwardingEnabled?': 'boolean',
                'webhookForwardingEventTypes?': type(
                  "'all' | 'errorStatuses' | 'marketingStatuses'",
                ).array(),
              }),
              'publicShare?': type({ 'isEnabled?': 'boolean' }),
              'security?': type({ 'allowedOrigins?': 'string[]' }),
            }),
            'folderId?': 'string | null',
            'variables?': type(
              type({
                id: 'string',
                name: 'string',
                'isSessionVariable?': 'boolean',
                'value?': type(type('string').or(type('string | null').array())).or('null'),
              }),
            ).array(),
            'edges?': type(
              type({
                id: 'string',
                from: type(
                  type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                ).or(type({ eventId: 'string' })),
                to: type({ groupId: 'string', 'blockId?': 'string' }),
              }),
            ).array(),
            'resultsTablePreferences?': type(
              type({
                columnsOrder: 'string[]',
                columnsVisibility: type({ '[string]': 'boolean' }),
                columnsWidth: type({ '[string]': 'number' }),
              }),
            ).or('null'),
            'publicId?': 'string | null',
            'customDomain?': 'string | null',
            'isClosed?': 'boolean',
            'whatsAppCredentialsId?': 'string | null',
            'riskLevel?': 'number | null',
            'events?': type([
              type({
                id: 'string',
                'outgoingEdgeId?': 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                type: "'start'",
              }),
            ]),
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'spaceId?': 'string | null',
          }),
        ).or(
          type({
            'version?': "'3' | '4' | '5'",
            'name?': 'string',
            'icon?': 'string | null',
            'selectedThemeTemplateId?': 'string | null',
            'groups?': type(
              type({
                id: 'string',
                title: 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                blocks: type(
                  type(
                    type(
                      type(
                        type(StartSchema).or(
                          type(
                            type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(
                              EmbedSchema,
                            ),
                          ).or(AudioSchema),
                        ),
                      ).or(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
                                              NumberInputSchema,
                                            ),
                                          ).or(UrlInputSchema),
                                        ).or(PhoneNumberInputSchema),
                                      ).or(DateInputSchema),
                                    ).or(TimeInputSchema),
                                  ).or(PaymentInputSchema),
                                ).or(RatingInputSchema),
                              ).or(CardsSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'choice input'",
                                items: type(
                                  type({
                                    'id?': 'unknown',
                                    'blockId?': 'unknown',
                                    'outgoingEdgeId?': 'unknown',
                                    'content?': 'unknown',
                                    'value?': 'unknown',
                                    'displayCondition?': 'unknown',
                                  }),
                                ).array(),
                                'options?': type({
                                  'variableId?': 'string',
                                  'isMultipleChoice?': 'boolean',
                                  'buttonLabel?': 'string',
                                  'dynamicVariableId?': 'string',
                                  'isSearchable?': 'boolean',
                                  'searchInputPlaceholder?': 'string',
                                  'areInitialSearchButtonsVisible?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              id: 'string',
                              'outgoingEdgeId?': 'string',
                              type: "'file input'",
                              'options?': type({
                                'variableId?': 'string',
                                'isRequired?': 'boolean',
                                'isMultipleAllowed?': 'boolean',
                                'labels?': type({
                                  'placeholder?': 'unknown',
                                  'button?': 'unknown',
                                  'clear?': 'unknown',
                                  'skip?': 'unknown',
                                  'success?': 'unknown',
                                }),
                                'allowedFileTypes?': type({
                                  'isEnabled?': 'unknown',
                                  'types?': 'unknown',
                                }),
                                'capture?': "'environment' | 'user'",
                                'sizeLimit?': 'number',
                                'visibility?': "'Auto' | 'Public' | 'Private'",
                              }),
                            }),
                          ),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'picture choice input'",
                            items: type(
                              type({
                                'id?': 'unknown',
                                'blockId?': 'unknown',
                                'outgoingEdgeId?': 'unknown',
                                'pictureSrc?': 'unknown',
                                'title?': 'unknown',
                                'description?': 'unknown',
                                'value?': 'unknown',
                                'displayCondition?': 'unknown',
                              }),
                            ).array(),
                            'options?': type({
                              'variableId?': 'string',
                              'isMultipleChoice?': 'boolean',
                              'isSearchable?': 'boolean',
                              'buttonLabel?': 'string',
                              'searchInputPlaceholder?': 'string',
                              'dynamicItems?': type({
                                'isEnabled?': 'unknown',
                                'titlesVariableId?': 'unknown',
                                'descriptionsVariableId?': 'unknown',
                                'pictureSrcsVariableId?': 'unknown',
                              }),
                            }),
                          }),
                        ),
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema),
                                ).or(TypebotLinkSchema),
                              ).or(WaitSchema),
                            ).or(JumpSchema),
                          ).or(ReturnSchema),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'Condition'",
                            items: type(
                              type({
                                'id?': 'unknown',
                                'blockId?': 'unknown',
                                'outgoingEdgeId?': 'unknown',
                                'content?': 'unknown',
                              }),
                            ).array(),
                            'options?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: "'AB test'",
                          items: type([
                            type({
                              'id?': 'unknown',
                              'blockId?': 'unknown',
                              'outgoingEdgeId?': 'unknown',
                              'path?': 'unknown',
                            }),
                            type({
                              'id?': 'unknown',
                              'blockId?': 'unknown',
                              'outgoingEdgeId?': 'unknown',
                              'path?': 'unknown',
                            }),
                          ]),
                          'options?': type({ 'aPercent?': 'number >= 0 & number <= 100' }),
                        }),
                      ),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(
                                    OpenaiSchema,
                                  ),
                                ).or(EmailSchema),
                              ).or(PixelSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'Google Sheets'",
                                'options?': type(
                                  type(
                                    type(
                                      type({
                                        'credentialsId?': 'unknown',
                                        'sheetId?': 'unknown',
                                        'spreadsheetId?': 'unknown',
                                        'action?': 'unknown',
                                        'referenceCell?': 'unknown',
                                        'filter?': 'unknown',
                                        'cellsToExtract?': 'unknown',
                                        'totalRowsToExtract?': 'unknown',
                                      }),
                                    ).or(InsertARowSchema),
                                  ).or(
                                    type({
                                      'credentialsId?': 'unknown',
                                      'sheetId?': 'unknown',
                                      'spreadsheetId?': 'unknown',
                                      'action?': 'unknown',
                                      'cellsToUpsert?': 'unknown',
                                      'referenceCell?': 'unknown',
                                      'filter?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'credentialsId?': 'unknown',
                                    'sheetId?': 'unknown',
                                    'spreadsheetId?': 'unknown',
                                    'action?': 'unknown',
                                  }),
                                ),
                              }),
                            ),
                          ).or(
                            type({
                              id: 'string',
                              'outgoingEdgeId?': 'string',
                              type: "'Make.com'",
                              'options?': type({
                                'variablesForTest?': 'unknown[]',
                                'responseVariableMapping?': 'unknown[]',
                                'isCustomBody?': 'boolean',
                                'isExecutedOnClient?': 'boolean',
                                'webhook?': type({
                                  'id?': 'unknown',
                                  'queryParams?': 'unknown',
                                  'headers?': 'unknown',
                                  'method?': 'unknown',
                                  'url?': 'unknown',
                                  'body?': 'unknown',
                                }),
                                'timeout?': 'number >= 1 & number <= 120',
                                'proxyCredentialsId?': 'string',
                              }),
                              'webhookId?': 'string',
                            }),
                          ),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'Pabbly'",
                            'options?': type({
                              'variablesForTest?': 'unknown[]',
                              'responseVariableMapping?': 'unknown[]',
                              'isCustomBody?': 'boolean',
                              'isExecutedOnClient?': 'boolean',
                              'webhook?': type({
                                'id?': 'unknown',
                                'queryParams?': 'unknown',
                                'headers?': 'unknown',
                                'method?': 'unknown',
                                'url?': 'unknown',
                                'body?': 'unknown',
                              }),
                              'timeout?': 'number >= 1 & number <= 120',
                              'proxyCredentialsId?': 'string',
                            }),
                            'webhookId?': 'string',
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
                          'options?': type({
                            'variablesForTest?': 'unknown[]',
                            'responseVariableMapping?': 'unknown[]',
                            'isCustomBody?': 'boolean',
                            'isExecutedOnClient?': 'boolean',
                            'webhook?': type({
                              'id?': 'unknown',
                              'queryParams?': 'unknown',
                              'headers?': 'unknown',
                              'method?': 'unknown',
                              'url?': 'unknown',
                              'body?': 'unknown',
                            }),
                            'timeout?': 'number >= 1 & number <= 120',
                            'proxyCredentialsId?': 'string',
                          }),
                          'webhookId?': 'string',
                        }),
                      ),
                    ).or(
                      type({
                        id: 'string',
                        'outgoingEdgeId?': 'string',
                        type: "'Zapier'",
                        'options?': type({
                          'variablesForTest?': 'unknown[]',
                          'responseVariableMapping?': 'unknown[]',
                          'isCustomBody?': 'boolean',
                          'isExecutedOnClient?': 'boolean',
                          'webhook?': type({
                            'id?': 'unknown',
                            'queryParams?': 'unknown',
                            'headers?': 'unknown',
                            'method?': 'unknown',
                            'url?': 'unknown',
                            'body?': 'unknown',
                          }),
                          'timeout?': 'number >= 1 & number <= 120',
                          'proxyCredentialsId?': 'string',
                        }),
                        'webhookId?': 'string',
                      }),
                    ),
                  ),
                ).array(),
              }),
            ).array(),
            'theme?': type({
              'general?': type({
                'font?': type('string').or(
                  type(GoogleSchema).or(
                    type({
                      type: "'Custom'",
                      'family?': 'string',
                      'css?': 'string',
                      'url?': type('string').describe('Deprecated, use `css` instead'),
                    }),
                  ),
                ),
                'background?': type({
                  'type?': "'Color' | 'Image' | 'None'",
                  'content?': 'string',
                }),
                'progressBar?': type({
                  'isEnabled?': 'boolean',
                  'color?': 'string',
                  'backgroundColor?': 'string',
                  'placement?': "'Top' | 'Bottom'",
                  'thickness?': 'number',
                  'position?': "'fixed' | 'absolute'",
                }),
              }),
              'chat?': type({
                'container?': type({
                  'maxWidth?': 'string',
                  'maxHeight?': 'string',
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'hostBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'guestBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'buttons?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'inputs?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                  'placeholderColor?': 'string',
                }),
                'roundness?': type("'none' | 'medium' | 'large'").describe(
                  'Deprecated, use `container.border.roundeness` instead',
                ),
                'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
              }),
              'customCss?': 'string',
            }),
            'settings?': type({
              'general?': type({
                'isBrandingEnabled?': 'boolean',
                'isTypingEmulationEnabled?': 'boolean',
                'isInputPrefillEnabled?': 'boolean',
                'isHideQueryParamsEnabled?': 'boolean',
                'isNewResultOnRefreshEnabled?': 'boolean',
                'rememberUser?': type({
                  'isEnabled?': 'boolean',
                  'storage?': "'session' | 'local'",
                }),
                'systemMessages?': type({
                  'invalidMessage?': 'string',
                  'botClosed?': 'string',
                  'networkErrorTitle?': 'string',
                  'networkErrorMessage?': 'string',
                  'popupBlockedTitle?': 'string',
                  'popupBlockedDescription?': 'string',
                  'popupBlockedButtonLabel?': 'string',
                  'fileUploadError?': 'string',
                  'fileUploadSizeError?': 'string',
                  'whatsAppPictureChoiceSelectLabel?': 'string',
                }),
              }),
              'typingEmulation?': type({
                'enabled?': 'boolean',
                'speed?': 'number',
                'maxDelay?': 'number',
                'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                'isDisabledOnFirstMessage?': 'boolean',
              }),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'imageUrl?': 'string',
                'favIconUrl?': 'string',
                'customHeadCode?': 'string',
                'googleTagManagerId?': 'string',
                'allowIndexing?': 'boolean',
              }),
              'whatsApp?': type({
                'isEnabled?': 'boolean',
                'startCondition?': type({
                  'logicalOperator?': "'OR' | 'AND'",
                  comparisons: type(
                    type({
                      id: 'string',
                      'comparisonOperator?':
                        "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                      'value?': 'string',
                    }),
                  ).array(),
                }),
                'sessionExpiryTimeout?': type('number >= 0.01 & number <= 48').describe(
                  'Expiration delay in hours after latest interaction',
                ),
                'errorAndMarketingStatusWebhookForwardUrl?': 'string.url',
                'isWebhookForwardingEnabled?': 'boolean',
                'webhookForwardingEventTypes?': type(
                  "'all' | 'errorStatuses' | 'marketingStatuses'",
                ).array(),
              }),
              'publicShare?': type({ 'isEnabled?': 'boolean' }),
              'security?': type({ 'allowedOrigins?': 'string[]' }),
            }),
            'folderId?': 'string | null',
            'variables?': type(
              type({
                id: 'string',
                name: 'string',
                'isSessionVariable?': 'boolean',
                'value?': type(type('string').or(type('string | null').array())).or('null'),
              }),
            ).array(),
            'edges?': type(
              type({
                id: 'string',
                from: type(
                  type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                ).or(type({ eventId: 'string' })),
                to: type({ groupId: 'string', 'blockId?': 'string' }),
              }),
            ).array(),
            'resultsTablePreferences?': type(
              type({
                columnsOrder: 'string[]',
                columnsVisibility: type({ '[string]': 'boolean' }),
                columnsWidth: type({ '[string]': 'number' }),
              }),
            ).or('null'),
            'publicId?': 'string | null',
            'customDomain?': 'string | null',
            'isClosed?': 'boolean',
            'whatsAppCredentialsId?': 'string | null',
            'riskLevel?': 'number | null',
            'events?': 'null',
            'updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'spaceId?': 'string | null',
          }),
        ),
        'overwrite?': type('boolean').describe(
          'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
        ),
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
                type({
                  message: "'success'",
                  'warnings?': type(
                    type({ type: "'trademarkInfringement'", trademark: 'string' }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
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
          content: { 'application/json': { schema: resolver(type({ message: "'success'" })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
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
                type({
                  publishedTypebot: type(
                    type(
                      type({
                        id: 'string',
                        version: "'6' | '6.1'",
                        createdAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        updatedAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        'lastActivityAt?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).or('null'),
                        typebotId: 'string',
                        groups: type(
                          type({
                            id: 'string',
                            title: 'string',
                            graphCoordinates: type({ x: 'number', y: 'number' }),
                            blocks: type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(StartSchema).or(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'text'",
                                                  'content?': type({
                                                    'html?': 'string',
                                                    'richText?': type('unknown | null').array(),
                                                    'plainText?': 'string',
                                                  }),
                                                }),
                                              ).or(ImageSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'video'",
                                                'content?': type({
                                                  'url?': 'string',
                                                  'id?': 'string',
                                                  'type?':
                                                    "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                                  'height?': 'unknown',
                                                  'aspectRatio?': 'string',
                                                  'maxWidth?': 'string',
                                                  'queryParamsStr?': 'string',
                                                  'areControlsDisplayed?': 'boolean',
                                                  'isAutoplayEnabled?': 'boolean',
                                                }),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'embed'",
                                              'content?': type({
                                                'url?': 'string',
                                                'height?': 'unknown',
                                                'waitForEvent?': type({
                                                  'isEnabled?': 'unknown',
                                                  'name?': 'unknown',
                                                  'saveDataInVariableId?': 'unknown',
                                                }),
                                              }),
                                            }),
                                          ),
                                        ).or(AudioSchema),
                                      ),
                                    ).or(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(TextInputSchema).or(
                                                              EmailInputSchema,
                                                            ),
                                                          ).or(
                                                            type({
                                                              id: 'string',
                                                              'outgoingEdgeId?': 'string',
                                                              type: "'number input'",
                                                              'options?': type({
                                                                'variableId?': 'string',
                                                                'labels?': type({
                                                                  'placeholder?': 'unknown',
                                                                  'button?': 'unknown',
                                                                }),
                                                                'min?': 'unknown',
                                                                'max?': 'unknown',
                                                                'step?': 'unknown',
                                                                'locale?':
                                                                  type('string').and(
                                                                    /^[a-z]{2}(-[A-Z]{2})?$/,
                                                                  ),
                                                                'style?':
                                                                  "'decimal' | 'currency' | 'percent' | 'unit'",
                                                                'currency?': 'string',
                                                                'unit?': type.enumerated(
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
                                                                ),
                                                              }),
                                                            }),
                                                          ),
                                                        ).or(UrlInputSchema),
                                                      ).or(PhoneNumberInputSchema),
                                                    ).or(DateInputSchema),
                                                  ).or(TimeInputSchema),
                                                ).or(PaymentInputSchema),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'rating input'",
                                                  'options?': type({
                                                    'variableId?': 'string',
                                                    'buttonType?': 'unknown | unknown',
                                                    'length?': 'number',
                                                    'startsAt?': 'unknown',
                                                    'labels?': type({
                                                      'left?': 'unknown',
                                                      'right?': 'unknown',
                                                      'button?': 'unknown',
                                                    }),
                                                    'customIcon?': type({
                                                      'isEnabled?': 'unknown',
                                                      'svg?': 'unknown',
                                                    }),
                                                    'isOneClickSubmitEnabled?': 'boolean',
                                                  }),
                                                }),
                                              ),
                                            ).or(CardsSchema),
                                          ).or(ChoiceInputSchema),
                                        ).or(FileInputSchema),
                                      ).or(PictureChoiceInputSchema),
                                    ),
                                  ).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(type(CodeSchema).or(RedirectSchema)).or(
                                                    SetVariableSchema,
                                                  ),
                                                ).or(TypebotLinkSchema),
                                              ).or(WaitSchema),
                                            ).or(JumpSchema),
                                          ).or(ReturnSchema),
                                        ).or(ConditionSchema),
                                      ).or(AbTestSchema),
                                    ).or(WebhookSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(ChatwootSchema).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'Google Analytics'",
                                                      'options?': type({
                                                        'trackingId?': 'string',
                                                        'category?': 'string',
                                                        'action?': 'string',
                                                        'label?': 'string',
                                                        'value?': 'unknown',
                                                        'sendTo?': 'string',
                                                      }),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'OpenAI'",
                                                    'options?': type(
                                                      type(
                                                        type(
                                                          type({
                                                            'task?': 'unknown',
                                                            'credentialsId?': 'unknown',
                                                            'baseUrl?': 'unknown',
                                                            'apiVersion?': 'unknown',
                                                          }),
                                                        ).or(
                                                          type({
                                                            'task?': 'unknown',
                                                            'model?': 'unknown',
                                                            'messages?': 'unknown',
                                                            'advancedSettings?': 'unknown',
                                                            'responseMapping?': 'unknown',
                                                            'credentialsId?': 'unknown',
                                                            'baseUrl?': 'unknown',
                                                            'apiVersion?': 'unknown',
                                                          }),
                                                        ),
                                                      ).or(CreateImageSchema),
                                                    ).or(CreateSpeechSchema),
                                                  }),
                                                ),
                                              ).or(EmailSchema),
                                            ).or(PixelSchema),
                                          ).or(GoogleSheetsSchema),
                                        ).or(MakeComSchema),
                                      ).or(PabblySchema),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: type("'Webhook'").describe(
                                          'Legacy name for HTTP Request block',
                                        ),
                                        'options?': type({
                                          'variablesForTest?': type('unknown | null').array(),
                                          'responseVariableMapping?':
                                            type('unknown | null').array(),
                                          'isCustomBody?': 'boolean',
                                          'isExecutedOnClient?': 'boolean',
                                          'webhook?': type({
                                            'queryParams?': 'unknown',
                                            'headers?': 'unknown',
                                            'method?': 'unknown',
                                            'url?': 'unknown',
                                            'body?': 'unknown',
                                          }),
                                          'timeout?': 'number >= 1 & number <= 120',
                                          'proxyCredentialsId?': 'string',
                                        }),
                                      }),
                                    ),
                                  ).or(ZapierSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      id: 'string',
                                                                      'outgoingEdgeId?': 'string',
                                                                      type: "'openai'",
                                                                      'options?': type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type({
                                                                                    'baseUrl?':
                                                                                      'unknown',
                                                                                    'apiVersion?':
                                                                                      'unknown',
                                                                                    'credentialsId?':
                                                                                      'unknown',
                                                                                    'action?':
                                                                                      'unknown',
                                                                                  }),
                                                                                ).or(
                                                                                  type({
                                                                                    'baseUrl?':
                                                                                      'unknown',
                                                                                    'apiVersion?':
                                                                                      'unknown',
                                                                                    'credentialsId?':
                                                                                      'unknown',
                                                                                    'action?':
                                                                                      'unknown',
                                                                                    'model?':
                                                                                      'unknown',
                                                                                    'messages?':
                                                                                      'unknown',
                                                                                    'tools?':
                                                                                      'unknown',
                                                                                    'temperature?':
                                                                                      'unknown',
                                                                                    'responseMapping?':
                                                                                      'unknown',
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                AskAssistantSchema,
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'unknown',
                                                                                'apiVersion?':
                                                                                  'unknown',
                                                                                'credentialsId?':
                                                                                  'unknown',
                                                                                'action?':
                                                                                  'unknown',
                                                                                'model?': 'unknown',
                                                                                'message?':
                                                                                  'unknown',
                                                                                'instructions?':
                                                                                  'unknown',
                                                                                'responseIdVariableId?':
                                                                                  'unknown',
                                                                                'fileSearchVectorStoreIds?':
                                                                                  'unknown',
                                                                                'fileSearchMaxNumResults?':
                                                                                  'unknown',
                                                                                'fileSearchScoreThreshold?':
                                                                                  'unknown',
                                                                                'webSearchEnabled?':
                                                                                  'unknown',
                                                                                'codeInterpreterEnabled?':
                                                                                  'unknown',
                                                                                'functions?':
                                                                                  'unknown',
                                                                                'temperature?':
                                                                                  'unknown',
                                                                                'responseMapping?':
                                                                                  'unknown',
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              'baseUrl?': 'unknown',
                                                                              'apiVersion?':
                                                                                'unknown',
                                                                              'credentialsId?':
                                                                                'unknown',
                                                                              'action?': 'unknown',
                                                                              'model?': 'unknown',
                                                                              'prompt?': 'unknown',
                                                                              'variablesToExtract?':
                                                                                'unknown',
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            'baseUrl?': 'unknown',
                                                                            'apiVersion?':
                                                                              'unknown',
                                                                            'credentialsId?':
                                                                              'unknown',
                                                                            'action?': 'unknown',
                                                                            'model?': 'unknown',
                                                                            'input?': 'unknown',
                                                                            'instructions?':
                                                                              'unknown',
                                                                            'voice?': 'unknown',
                                                                            'saveUrlInVariableId?':
                                                                              'unknown',
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        CreateTranscriptionSchema,
                                                                      ),
                                                                    }),
                                                                  ).or(CalComSchema),
                                                                ).or(ChatNodeSchema),
                                                              ).or(QrCodeSchema),
                                                            ).or(
                                                              type({
                                                                id: 'string',
                                                                'outgoingEdgeId?': 'string',
                                                                type: "'dify-ai'",
                                                                'options?': type(
                                                                  type(
                                                                    type({
                                                                      'credentialsId?': 'unknown',
                                                                      'action?': 'unknown',
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      'credentialsId?': 'unknown',
                                                                      'action?': 'unknown',
                                                                      'query?': 'unknown',
                                                                      'conversationVariableId?':
                                                                        'unknown',
                                                                      'user?': 'unknown',
                                                                      'inputs?': 'unknown',
                                                                      'responseMapping?': 'unknown',
                                                                    }),
                                                                  ),
                                                                ).or(QueryKnowledgeBaseSchema),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              id: 'string',
                                                              'outgoingEdgeId?': 'string',
                                                              type: "'mistral'",
                                                              'options?': type(
                                                                type(
                                                                  type({
                                                                    'credentialsId?': 'unknown',
                                                                    'action?': 'unknown',
                                                                  }),
                                                                ).or(
                                                                  type({
                                                                    'credentialsId?': 'unknown',
                                                                    'action?': 'unknown',
                                                                    'model?': 'unknown',
                                                                    'messages?': 'unknown',
                                                                    'tools?': 'unknown',
                                                                    'temperature?': 'unknown',
                                                                    'responseMapping?': 'unknown',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  'credentialsId?': 'unknown',
                                                                  'action?': 'unknown',
                                                                  'model?': 'unknown',
                                                                  'prompt?': 'unknown',
                                                                  'variablesToExtract?': 'unknown',
                                                                }),
                                                              ),
                                                            }),
                                                          ),
                                                        ).or(ElevenlabsSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'anthropic'",
                                                          'options?': type(
                                                            type(
                                                              type({
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                              }),
                                                            ).or(
                                                              type({
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                                'model?': 'unknown',
                                                                'messages?': 'unknown',
                                                                'tools?': 'unknown',
                                                                'systemMessage?': 'unknown',
                                                                'temperature?': 'unknown',
                                                                'maxTokens?': 'unknown',
                                                                'responseMapping?': 'unknown',
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'credentialsId?': 'unknown',
                                                              'action?': 'unknown',
                                                              'model?': 'unknown',
                                                              'prompt?': 'unknown',
                                                              'variablesToExtract?': 'unknown',
                                                            }),
                                                          ),
                                                        }),
                                                      ),
                                                    ).or(
                                                      type({
                                                        id: 'string',
                                                        'outgoingEdgeId?': 'string',
                                                        type: "'together-ai'",
                                                        'options?': type(
                                                          type({
                                                            'credentialsId?': 'unknown',
                                                            'action?': 'unknown',
                                                          }),
                                                        ).or(
                                                          type({
                                                            'credentialsId?': 'unknown',
                                                            'action?': 'unknown',
                                                            'model?': 'unknown',
                                                            'messages?': 'unknown',
                                                            'tools?': 'unknown',
                                                            'temperature?': 'unknown',
                                                            'responseMapping?': 'unknown',
                                                          }),
                                                        ),
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'open-router'",
                                                      'options?': type(
                                                        type({
                                                          'credentialsId?': 'unknown',
                                                          'action?': 'unknown',
                                                        }),
                                                      ).or(
                                                        type({
                                                          'credentialsId?': 'unknown',
                                                          'action?': 'unknown',
                                                          'model?': 'unknown',
                                                          'messages?': 'unknown',
                                                          'tools?': 'unknown',
                                                          'temperature?': 'unknown',
                                                          'responseMapping?': 'unknown',
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                ).or(NocodbSchema),
                                              ).or(SegmentSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'groq'",
                                                'options?': type(
                                                  type({
                                                    'credentialsId?': 'unknown',
                                                    'action?': 'unknown',
                                                  }),
                                                ).or(
                                                  type({
                                                    'credentialsId?': 'unknown',
                                                    'action?': 'unknown',
                                                    'model?': 'unknown',
                                                    'messages?': 'unknown',
                                                    'tools?': 'unknown',
                                                    'temperature?': 'unknown',
                                                    'responseMapping?': 'unknown',
                                                  }),
                                                ),
                                              }),
                                            ),
                                          ).or(ZendeskSchema),
                                        ).or(PosthogSchema),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'perplexity'",
                                          'options?': type(
                                            type({
                                              'credentialsId?': 'unknown',
                                              'action?': 'unknown',
                                            }),
                                          ).or(
                                            type({
                                              'credentialsId?': 'unknown',
                                              'action?': 'unknown',
                                              'model?': 'unknown',
                                              'messages?': 'unknown',
                                              'tools?': 'unknown',
                                              'temperature?': 'unknown',
                                              'responseMapping?': 'unknown',
                                            }),
                                          ),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'deepseek'",
                                        'options?': type(
                                          type({
                                            'credentialsId?': 'unknown',
                                            'action?': 'unknown',
                                          }),
                                        ).or(
                                          type({
                                            'credentialsId?': 'unknown',
                                            'action?': 'unknown',
                                            'model?': 'unknown',
                                            'messages?': 'unknown',
                                            'tools?': 'unknown',
                                            'temperature?': 'unknown',
                                            'responseMapping?': 'unknown',
                                          }),
                                        ),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'blink'",
                                      'options?': type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                'credentialsId?': 'unknown',
                                                'action?': 'unknown',
                                              }),
                                            ).or(GetUsersSchema),
                                          ).or(
                                            type({
                                              'credentialsId?': 'unknown',
                                              'action?': 'unknown',
                                              'categoryId?': 'unknown',
                                              'ribbonColor?': 'unknown',
                                              'sections?': 'unknown',
                                              'allowComments?': 'unknown',
                                              'allowReactions?': 'unknown',
                                              'userIds?': 'unknown',
                                              'groupIds?': 'unknown',
                                              'pushNotification?': 'unknown',
                                              'responseMapping?': 'unknown',
                                            }),
                                          ),
                                        ).or(SendChatMessageSchema),
                                      ).or(
                                        type({
                                          'credentialsId?': 'unknown',
                                          'action?': 'unknown',
                                          'url?': 'unknown',
                                        }),
                                      ),
                                    }),
                                  ),
                                ).or(GmailSchema),
                              ),
                            ).array(),
                          }),
                        ).array(),
                        events: type([
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            graphCoordinates: type({ x: 'number', y: 'number' }),
                            type: "'start'",
                          }),
                        ]),
                        edges: type(
                          type({
                            id: 'string',
                            from: type(
                              type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                            ).or(type({ eventId: 'string' })),
                            to: type({ groupId: 'string', 'blockId?': 'string' }),
                          }),
                        ).array(),
                        variables: type(
                          type({
                            id: 'string',
                            name: 'string',
                            'isSessionVariable?': 'boolean',
                            'value?': type(type('string').or(type('string | null').array())).or(
                              'null',
                            ),
                          }),
                        ).array(),
                        theme: type({
                          'general?': type({
                            'font?': type('string').or(
                              type(GoogleSchema).or(
                                type({
                                  type: "'Custom'",
                                  'family?': 'string',
                                  'css?': 'string',
                                  'url?': type('string').describe('Deprecated, use `css` instead'),
                                }),
                              ),
                            ),
                            'background?': type({
                              'type?': "'Color' | 'Image' | 'None'",
                              'content?': 'string',
                            }),
                            'progressBar?': type({
                              'isEnabled?': 'boolean',
                              'color?': 'string',
                              'backgroundColor?': 'string',
                              'placement?': "'Top' | 'Bottom'",
                              'thickness?': 'number',
                              'position?': "'fixed' | 'absolute'",
                            }),
                          }),
                          'chat?': type({
                            'container?': type({
                              'maxWidth?': 'string',
                              'maxHeight?': 'string',
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                            'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                            'hostBubbles?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'guestBubbles?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'buttons?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'inputs?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                              'placeholderColor?': 'string',
                            }),
                            'roundness?': type("'none' | 'medium' | 'large'").describe(
                              'Deprecated, use `container.border.roundeness` instead',
                            ),
                            'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                          }),
                          'customCss?': 'string',
                        }),
                        settings: type({
                          'general?': type({
                            'isBrandingEnabled?': 'boolean',
                            'isTypingEmulationEnabled?': 'boolean',
                            'isInputPrefillEnabled?': 'boolean',
                            'isHideQueryParamsEnabled?': 'boolean',
                            'isNewResultOnRefreshEnabled?': 'boolean',
                            'rememberUser?': type({
                              'isEnabled?': 'boolean',
                              'storage?': "'session' | 'local'",
                            }),
                            'systemMessages?': type({
                              'invalidMessage?': 'string',
                              'botClosed?': 'string',
                              'networkErrorTitle?': 'string',
                              'networkErrorMessage?': 'string',
                              'popupBlockedTitle?': 'string',
                              'popupBlockedDescription?': 'string',
                              'popupBlockedButtonLabel?': 'string',
                              'fileUploadError?': 'string',
                              'fileUploadSizeError?': 'string',
                              'whatsAppPictureChoiceSelectLabel?': 'string',
                            }),
                          }),
                          'typingEmulation?': type({
                            'enabled?': 'boolean',
                            'speed?': 'number',
                            'maxDelay?': 'number',
                            'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                            'isDisabledOnFirstMessage?': 'boolean',
                          }),
                          'metadata?': type({
                            'title?': 'string',
                            'description?': 'string',
                            'imageUrl?': 'string',
                            'favIconUrl?': 'string',
                            'customHeadCode?': 'string',
                            'googleTagManagerId?': 'string',
                            'allowIndexing?': 'boolean',
                          }),
                          'whatsApp?': 'unknown',
                          'publicShare?': type({ 'isEnabled?': 'boolean' }),
                          'security?': type({ 'allowedOrigins?': 'string[]' }),
                        }),
                      }),
                    ).or(
                      type({
                        id: 'string',
                        version: "'3' | '4' | '5'",
                        createdAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        updatedAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        'lastActivityAt?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).or('null'),
                        typebotId: 'string',
                        groups: type(
                          type({
                            id: 'string',
                            title: 'string',
                            graphCoordinates: type({ x: 'number', y: 'number' }),
                            blocks: type(
                              type(
                                type(
                                  type(
                                    type(StartSchema).or(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'text'",
                                                'content?': type({
                                                  'html?': 'string',
                                                  'richText?': type('unknown | null').array(),
                                                  'plainText?': 'string',
                                                }),
                                              }),
                                            ).or(ImageSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'video'",
                                              'content?': type({
                                                'url?': 'string',
                                                'id?': 'string',
                                                'type?':
                                                  "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                                'height?': 'unknown',
                                                'aspectRatio?': 'string',
                                                'maxWidth?': 'string',
                                                'queryParamsStr?': 'string',
                                                'areControlsDisplayed?': 'boolean',
                                                'isAutoplayEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'embed'",
                                            'content?': type({
                                              'url?': 'string',
                                              'height?': 'unknown',
                                              'waitForEvent?': type({
                                                'isEnabled?': 'unknown',
                                                'name?': 'unknown',
                                                'saveDataInVariableId?': 'unknown',
                                              }),
                                            }),
                                          }),
                                        ),
                                      ).or(AudioSchema),
                                    ),
                                  ).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(TextInputSchema).or(
                                                            EmailInputSchema,
                                                          ),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'number input'",
                                                            'options?': type({
                                                              'variableId?': 'string',
                                                              'labels?': type({
                                                                'placeholder?': 'unknown',
                                                                'button?': 'unknown',
                                                              }),
                                                              'min?': 'unknown',
                                                              'max?': 'unknown',
                                                              'step?': 'unknown',
                                                              'locale?':
                                                                type('string').and(
                                                                  /^[a-z]{2}(-[A-Z]{2})?$/,
                                                                ),
                                                              'style?':
                                                                "'decimal' | 'currency' | 'percent' | 'unit'",
                                                              'currency?': 'string',
                                                              'unit?': type.enumerated(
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
                                                              ),
                                                            }),
                                                          }),
                                                        ),
                                                      ).or(UrlInputSchema),
                                                    ).or(PhoneNumberInputSchema),
                                                  ).or(DateInputSchema),
                                                ).or(TimeInputSchema),
                                              ).or(PaymentInputSchema),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'rating input'",
                                                'options?': type({
                                                  'variableId?': 'string',
                                                  'buttonType?': 'unknown | unknown',
                                                  'length?': 'number',
                                                  'startsAt?': 'unknown',
                                                  'labels?': type({
                                                    'left?': 'unknown',
                                                    'right?': 'unknown',
                                                    'button?': 'unknown',
                                                  }),
                                                  'customIcon?': type({
                                                    'isEnabled?': 'unknown',
                                                    'svg?': 'unknown',
                                                  }),
                                                  'isOneClickSubmitEnabled?': 'boolean',
                                                }),
                                              }),
                                            ),
                                          ).or(CardsSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'choice input'",
                                            items: type(
                                              type({
                                                'id?': 'unknown',
                                                'blockId?': 'unknown',
                                                'outgoingEdgeId?': 'unknown',
                                                'content?': 'unknown',
                                                'value?': 'unknown',
                                                'displayCondition?': 'unknown',
                                              }),
                                            ).array(),
                                            'options?': type({
                                              'variableId?': 'string',
                                              'isMultipleChoice?': 'boolean',
                                              'buttonLabel?': 'string',
                                              'dynamicVariableId?': 'string',
                                              'isSearchable?': 'boolean',
                                              'searchInputPlaceholder?': 'string',
                                              'areInitialSearchButtonsVisible?': 'boolean',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'file input'",
                                          'options?': type({
                                            'variableId?': 'string',
                                            'isRequired?': 'boolean',
                                            'isMultipleAllowed?': 'boolean',
                                            'labels?': type({
                                              'placeholder?': 'unknown',
                                              'button?': 'unknown',
                                              'clear?': 'unknown',
                                              'skip?': 'unknown',
                                              'success?': 'unknown',
                                            }),
                                            'allowedFileTypes?': type({
                                              'isEnabled?': 'unknown',
                                              'types?': 'unknown',
                                            }),
                                            'capture?': "'environment' | 'user'",
                                            'sizeLimit?': 'number',
                                            'visibility?': "'Auto' | 'Public' | 'Private'",
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'picture choice input'",
                                        items: type(
                                          type({
                                            'id?': 'unknown',
                                            'blockId?': 'unknown',
                                            'outgoingEdgeId?': 'unknown',
                                            'pictureSrc?': 'unknown',
                                            'title?': 'unknown',
                                            'description?': 'unknown',
                                            'value?': 'unknown',
                                            'displayCondition?': 'unknown',
                                          }),
                                        ).array(),
                                        'options?': type({
                                          'variableId?': 'string',
                                          'isMultipleChoice?': 'boolean',
                                          'isSearchable?': 'boolean',
                                          'buttonLabel?': 'string',
                                          'searchInputPlaceholder?': 'string',
                                          'dynamicItems?': type({
                                            'isEnabled?': 'unknown',
                                            'titlesVariableId?': 'unknown',
                                            'descriptionsVariableId?': 'unknown',
                                            'pictureSrcsVariableId?': 'unknown',
                                          }),
                                        }),
                                      }),
                                    ),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(CodeSchema).or(RedirectSchema)).or(
                                                SetVariableSchema,
                                              ),
                                            ).or(TypebotLinkSchema),
                                          ).or(WaitSchema),
                                        ).or(JumpSchema),
                                      ).or(ReturnSchema),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'Condition'",
                                        items: type(
                                          type({
                                            'id?': 'unknown',
                                            'blockId?': 'unknown',
                                            'outgoingEdgeId?': 'unknown',
                                            'content?': 'unknown',
                                          }),
                                        ).array(),
                                        'options?': 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'AB test'",
                                      items: type([
                                        type({
                                          'id?': 'unknown',
                                          'blockId?': 'unknown',
                                          'outgoingEdgeId?': 'unknown',
                                          'path?': 'unknown',
                                        }),
                                        type({
                                          'id?': 'unknown',
                                          'blockId?': 'unknown',
                                          'outgoingEdgeId?': 'unknown',
                                          'path?': 'unknown',
                                        }),
                                      ]),
                                      'options?': type({
                                        'aPercent?': 'number >= 0 & number <= 100',
                                      }),
                                    }),
                                  ),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(ChatwootSchema).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'Google Analytics'",
                                                    'options?': type({
                                                      'trackingId?': 'string',
                                                      'category?': 'string',
                                                      'action?': 'string',
                                                      'label?': 'string',
                                                      'value?': 'unknown',
                                                      'sendTo?': 'string',
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'OpenAI'",
                                                  'options?': type(
                                                    type(
                                                      type(
                                                        type({
                                                          'task?': 'unknown',
                                                          'credentialsId?': 'unknown',
                                                          'baseUrl?': 'unknown',
                                                          'apiVersion?': 'unknown',
                                                        }),
                                                      ).or(
                                                        type({
                                                          'task?': 'unknown',
                                                          'model?': 'unknown',
                                                          'messages?': 'unknown',
                                                          'advancedSettings?': 'unknown',
                                                          'responseMapping?': 'unknown',
                                                          'credentialsId?': 'unknown',
                                                          'baseUrl?': 'unknown',
                                                          'apiVersion?': 'unknown',
                                                        }),
                                                      ),
                                                    ).or(CreateImageSchema),
                                                  ).or(CreateSpeechSchema),
                                                }),
                                              ),
                                            ).or(EmailSchema),
                                          ).or(PixelSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'Google Sheets'",
                                            'options?': type(
                                              type(
                                                type(
                                                  type({
                                                    'credentialsId?': 'unknown',
                                                    'sheetId?': 'unknown',
                                                    'spreadsheetId?': 'unknown',
                                                    'action?': 'unknown',
                                                    'referenceCell?': 'unknown',
                                                    'filter?': 'unknown',
                                                    'cellsToExtract?': 'unknown',
                                                    'totalRowsToExtract?': 'unknown',
                                                  }),
                                                ).or(InsertARowSchema),
                                              ).or(
                                                type({
                                                  'credentialsId?': 'unknown',
                                                  'sheetId?': 'unknown',
                                                  'spreadsheetId?': 'unknown',
                                                  'action?': 'unknown',
                                                  'cellsToUpsert?': 'unknown',
                                                  'referenceCell?': 'unknown',
                                                  'filter?': 'unknown',
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'credentialsId?': 'unknown',
                                                'sheetId?': 'unknown',
                                                'spreadsheetId?': 'unknown',
                                                'action?': 'unknown',
                                              }),
                                            ),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'Make.com'",
                                          'options?': type({
                                            'variablesForTest?': type('unknown | null').array(),
                                            'responseVariableMapping?':
                                              type('unknown | null').array(),
                                            'isCustomBody?': 'boolean',
                                            'isExecutedOnClient?': 'boolean',
                                            'webhook?': type({
                                              'id?': 'unknown',
                                              'queryParams?': 'unknown',
                                              'headers?': 'unknown',
                                              'method?': 'unknown',
                                              'url?': 'unknown',
                                              'body?': 'unknown',
                                            }),
                                            'timeout?': 'number >= 1 & number <= 120',
                                            'proxyCredentialsId?': 'string',
                                          }),
                                          'webhookId?': 'string',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        id: 'string',
                                        'outgoingEdgeId?': 'string',
                                        type: "'Pabbly'",
                                        'options?': type({
                                          'variablesForTest?': type('unknown | null').array(),
                                          'responseVariableMapping?':
                                            type('unknown | null').array(),
                                          'isCustomBody?': 'boolean',
                                          'isExecutedOnClient?': 'boolean',
                                          'webhook?': type({
                                            'id?': 'unknown',
                                            'queryParams?': 'unknown',
                                            'headers?': 'unknown',
                                            'method?': 'unknown',
                                            'url?': 'unknown',
                                            'body?': 'unknown',
                                          }),
                                          'timeout?': 'number >= 1 & number <= 120',
                                          'proxyCredentialsId?': 'string',
                                        }),
                                        'webhookId?': 'string',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: type("'Webhook'").describe(
                                        'Legacy name for HTTP Request block',
                                      ),
                                      'options?': type({
                                        'variablesForTest?': type('unknown | null').array(),
                                        'responseVariableMapping?': type('unknown | null').array(),
                                        'isCustomBody?': 'boolean',
                                        'isExecutedOnClient?': 'boolean',
                                        'webhook?': type({
                                          'id?': 'unknown',
                                          'queryParams?': 'unknown',
                                          'headers?': 'unknown',
                                          'method?': 'unknown',
                                          'url?': 'unknown',
                                          'body?': 'unknown',
                                        }),
                                        'timeout?': 'number >= 1 & number <= 120',
                                        'proxyCredentialsId?': 'string',
                                      }),
                                      'webhookId?': 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'Zapier'",
                                    'options?': type({
                                      'variablesForTest?': type('unknown | null').array(),
                                      'responseVariableMapping?': type('unknown | null').array(),
                                      'isCustomBody?': 'boolean',
                                      'isExecutedOnClient?': 'boolean',
                                      'webhook?': type({
                                        'id?': 'unknown',
                                        'queryParams?': 'unknown',
                                        'headers?': 'unknown',
                                        'method?': 'unknown',
                                        'url?': 'unknown',
                                        'body?': 'unknown',
                                      }),
                                      'timeout?': 'number >= 1 & number <= 120',
                                      'proxyCredentialsId?': 'string',
                                    }),
                                    'webhookId?': 'string',
                                  }),
                                ),
                              ),
                            ).array(),
                          }),
                        ).array(),
                        events: 'null',
                        edges: type(
                          type({
                            id: 'string',
                            from: type(
                              type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                            ).or(type({ eventId: 'string' })),
                            to: type({ groupId: 'string', 'blockId?': 'string' }),
                          }),
                        ).array(),
                        variables: type(
                          type({
                            id: 'string',
                            name: 'string',
                            'isSessionVariable?': 'boolean',
                            'value?': type(type('string').or(type('string | null').array())).or(
                              'null',
                            ),
                          }),
                        ).array(),
                        theme: type({
                          'general?': type({
                            'font?': type('string').or(
                              type(GoogleSchema).or(
                                type({
                                  type: "'Custom'",
                                  'family?': 'string',
                                  'css?': 'string',
                                  'url?': type('string').describe('Deprecated, use `css` instead'),
                                }),
                              ),
                            ),
                            'background?': type({
                              'type?': "'Color' | 'Image' | 'None'",
                              'content?': 'string',
                            }),
                            'progressBar?': type({
                              'isEnabled?': 'boolean',
                              'color?': 'string',
                              'backgroundColor?': 'string',
                              'placement?': "'Top' | 'Bottom'",
                              'thickness?': 'number',
                              'position?': "'fixed' | 'absolute'",
                            }),
                          }),
                          'chat?': type({
                            'container?': type({
                              'maxWidth?': 'string',
                              'maxHeight?': 'string',
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                            'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                            'hostBubbles?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'guestBubbles?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'buttons?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                            }),
                            'inputs?': type({
                              'backgroundColor?': 'string',
                              'color?': 'string',
                              'blur?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                              'border?': type({
                                'thickness?': 'number',
                                'color?': 'string',
                                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                                'customRoundeness?': 'number',
                                'opacity?': 'number >= 0 & number <= 1',
                              }),
                              'placeholderColor?': 'string',
                            }),
                            'roundness?': type("'none' | 'medium' | 'large'").describe(
                              'Deprecated, use `container.border.roundeness` instead',
                            ),
                            'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                          }),
                          'customCss?': 'string',
                        }),
                        settings: type({
                          'general?': type({
                            'isBrandingEnabled?': 'boolean',
                            'isTypingEmulationEnabled?': 'boolean',
                            'isInputPrefillEnabled?': 'boolean',
                            'isHideQueryParamsEnabled?': 'boolean',
                            'isNewResultOnRefreshEnabled?': 'boolean',
                            'rememberUser?': type({
                              'isEnabled?': 'boolean',
                              'storage?': "'session' | 'local'",
                            }),
                            'systemMessages?': type({
                              'invalidMessage?': 'string',
                              'botClosed?': 'string',
                              'networkErrorTitle?': 'string',
                              'networkErrorMessage?': 'string',
                              'popupBlockedTitle?': 'string',
                              'popupBlockedDescription?': 'string',
                              'popupBlockedButtonLabel?': 'string',
                              'fileUploadError?': 'string',
                              'fileUploadSizeError?': 'string',
                              'whatsAppPictureChoiceSelectLabel?': 'string',
                            }),
                          }),
                          'typingEmulation?': type({
                            'enabled?': 'boolean',
                            'speed?': 'number',
                            'maxDelay?': 'number',
                            'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                            'isDisabledOnFirstMessage?': 'boolean',
                          }),
                          'metadata?': type({
                            'title?': 'string',
                            'description?': 'string',
                            'imageUrl?': 'string',
                            'favIconUrl?': 'string',
                            'customHeadCode?': 'string',
                            'googleTagManagerId?': 'string',
                            'allowIndexing?': 'boolean',
                          }),
                          'whatsApp?': 'unknown',
                          'publicShare?': type({ 'isEnabled?': 'boolean' }),
                          'security?': type({ 'allowedOrigins?': 'string[]' }),
                        }),
                      }),
                    ),
                  ).or('null'),
                  'version?': type("'3' | '4' | '5' | '6' | '6.1'").describe(
                    'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'query',
      type({
        'migrateToLatestVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If enabled, the typebot will be converted to the latest schema version'),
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
                type({
                  typebot: type({
                    version: "'6' | '6.1'",
                    id: 'string',
                    name: 'string',
                    events: type([
                      type({
                        id: 'string',
                        'outgoingEdgeId?': 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        type: "'start'",
                      }),
                    ]),
                    groups: type(
                      type({
                        id: 'string',
                        title: 'string',
                        graphCoordinates: type({ x: 'number', y: 'number' }),
                        blocks: type(
                          type(
                            type(
                              type(
                                type(
                                  type(StartSchema).or(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'text'",
                                              'content?': type({
                                                'html?': 'string',
                                                'richText?': type('unknown | null').array(),
                                                'plainText?': 'string',
                                              }),
                                            }),
                                          ).or(ImageSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'video'",
                                            'content?': type({
                                              'url?': 'string',
                                              'id?': 'string',
                                              'type?':
                                                "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                              'height?': 'unknown',
                                              'aspectRatio?': 'string',
                                              'maxWidth?': 'string',
                                              'queryParamsStr?': 'string',
                                              'areControlsDisplayed?': 'boolean',
                                              'isAutoplayEnabled?': 'boolean',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          id: 'string',
                                          'outgoingEdgeId?': 'string',
                                          type: "'embed'",
                                          'content?': type({
                                            'url?': 'string',
                                            'height?': 'unknown',
                                            'waitForEvent?': type({
                                              'isEnabled?': 'boolean',
                                              'name?': 'string',
                                              'saveDataInVariableId?': 'string',
                                            }),
                                          }),
                                        }),
                                      ),
                                    ).or(AudioSchema),
                                  ),
                                ).or(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(TextInputSchema).or(EmailInputSchema),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'number input'",
                                                          'options?': type({
                                                            'variableId?': 'string',
                                                            'labels?': type({
                                                              'placeholder?': 'string',
                                                              'button?': 'string',
                                                            }),
                                                            'min?': 'unknown',
                                                            'max?': 'unknown',
                                                            'step?': 'unknown',
                                                            'locale?':
                                                              type('string').and(
                                                                /^[a-z]{2}(-[A-Z]{2})?$/,
                                                              ),
                                                            'style?':
                                                              "'decimal' | 'currency' | 'percent' | 'unit'",
                                                            'currency?': 'string',
                                                            'unit?': type.enumerated(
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
                                                            ),
                                                          }),
                                                        }),
                                                      ),
                                                    ).or(UrlInputSchema),
                                                  ).or(PhoneNumberInputSchema),
                                                ).or(DateInputSchema),
                                              ).or(TimeInputSchema),
                                            ).or(PaymentInputSchema),
                                          ).or(
                                            type({
                                              id: 'string',
                                              'outgoingEdgeId?': 'string',
                                              type: "'rating input'",
                                              'options?': type({
                                                'variableId?': 'string',
                                                'buttonType?': "'Icons' | 'Numbers'",
                                                'length?': 'number',
                                                'startsAt?': 'unknown',
                                                'labels?': type({
                                                  'left?': 'string',
                                                  'right?': 'string',
                                                  'button?': 'string',
                                                }),
                                                'customIcon?': type({
                                                  'isEnabled?': 'boolean',
                                                  'svg?': 'string',
                                                }),
                                                'isOneClickSubmitEnabled?': 'boolean',
                                              }),
                                            }),
                                          ),
                                        ).or(CardsSchema),
                                      ).or(ChoiceInputSchema),
                                    ).or(FileInputSchema),
                                  ).or(PictureChoiceInputSchema),
                                ),
                              ).or(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(CodeSchema).or(RedirectSchema)).or(
                                                SetVariableSchema,
                                              ),
                                            ).or(TypebotLinkSchema),
                                          ).or(WaitSchema),
                                        ).or(JumpSchema),
                                      ).or(ReturnSchema),
                                    ).or(ConditionSchema),
                                  ).or(AbTestSchema),
                                ).or(WebhookSchema),
                              ),
                            ).or(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(ChatwootSchema).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'Google Analytics'",
                                                  'options?': type({
                                                    'trackingId?': 'string',
                                                    'category?': 'string',
                                                    'action?': 'string',
                                                    'label?': 'string',
                                                    'value?': 'unknown',
                                                    'sendTo?': 'string',
                                                  }),
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                id: 'string',
                                                'outgoingEdgeId?': 'string',
                                                type: "'OpenAI'",
                                                'options?': type(
                                                  type(
                                                    type(
                                                      type({
                                                        'task?': 'unknown',
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        task: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'advancedSettings?': type({
                                                          'temperature?': 'unknown',
                                                        }),
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                        'credentialsId?': 'string',
                                                        'baseUrl?': 'string',
                                                        'apiVersion?': 'string',
                                                      }),
                                                    ),
                                                  ).or(CreateImageSchema),
                                                ).or(CreateSpeechSchema),
                                              }),
                                            ),
                                          ).or(EmailSchema),
                                        ).or(PixelSchema),
                                      ).or(GoogleSheetsSchema),
                                    ).or(MakeComSchema),
                                  ).or(PabblySchema),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: type("'Webhook'").describe(
                                      'Legacy name for HTTP Request block',
                                    ),
                                    'options?': type({
                                      'variablesForTest?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'value?': 'unknown',
                                        }),
                                      ).array(),
                                      'responseVariableMapping?': type(
                                        type({
                                          'id?': 'unknown',
                                          'variableId?': 'unknown',
                                          'bodyPath?': 'unknown',
                                        }),
                                      ).array(),
                                      'isCustomBody?': 'boolean',
                                      'isExecutedOnClient?': 'boolean',
                                      'webhook?': type({
                                        'queryParams?': type('unknown | null').array(),
                                        'headers?': type('unknown | null').array(),
                                        'method?':
                                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                        'url?': 'string',
                                        'body?': 'string',
                                      }),
                                      'timeout?': 'number >= 1 & number <= 120',
                                      'proxyCredentialsId?': 'string',
                                    }),
                                  }),
                                ),
                              ).or(ZapierSchema),
                            ),
                          ).or(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type({
                                                                  id: 'string',
                                                                  'outgoingEdgeId?': 'string',
                                                                  type: "'openai'",
                                                                  'options?': type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                'action?':
                                                                                  'unknown',
                                                                              }),
                                                                            ).or(
                                                                              type({
                                                                                'baseUrl?':
                                                                                  'string',
                                                                                'apiVersion?':
                                                                                  'string',
                                                                                'credentialsId?':
                                                                                  'string',
                                                                                action:
                                                                                  "'Create chat completion'",
                                                                                'model?': 'string',
                                                                                'messages?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'tools?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                                'temperature?':
                                                                                  'unknown',
                                                                                'responseMapping?':
                                                                                  type(
                                                                                    'unknown | null',
                                                                                  ).array(),
                                                                              }),
                                                                            ),
                                                                          ).or(AskAssistantSchema),
                                                                        ).or(
                                                                          type({
                                                                            'baseUrl?': 'string',
                                                                            'apiVersion?': 'string',
                                                                            'credentialsId?':
                                                                              'string',
                                                                            action: "'Ask Model'",
                                                                            'model?': 'string',
                                                                            'message?': 'string',
                                                                            'instructions?':
                                                                              'string',
                                                                            'responseIdVariableId?':
                                                                              'string',
                                                                            'fileSearchVectorStoreIds?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'fileSearchMaxNumResults?':
                                                                              'unknown',
                                                                            'fileSearchScoreThreshold?':
                                                                              'unknown',
                                                                            'webSearchEnabled?':
                                                                              'boolean',
                                                                            'codeInterpreterEnabled?':
                                                                              'boolean',
                                                                            'functions?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                            'temperature?':
                                                                              'unknown',
                                                                            'responseMapping?':
                                                                              type(
                                                                                'unknown | null',
                                                                              ).array(),
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'baseUrl?': 'string',
                                                                          'apiVersion?': 'string',
                                                                          'credentialsId?':
                                                                            'string',
                                                                          action:
                                                                            "'Generate variables'",
                                                                          'model?': 'string',
                                                                          'prompt?': 'string',
                                                                          'variablesToExtract?':
                                                                            type(
                                                                              'unknown | null',
                                                                            ).array(),
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'baseUrl?': 'string',
                                                                        'apiVersion?': 'string',
                                                                        'credentialsId?': 'string',
                                                                        action: "'Create speech'",
                                                                        'model?': 'string',
                                                                        'input?': 'string',
                                                                        'instructions?': 'string',
                                                                        'voice?':
                                                                          "'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'",
                                                                        'saveUrlInVariableId?':
                                                                          'string',
                                                                      }),
                                                                    ),
                                                                  ).or(CreateTranscriptionSchema),
                                                                }),
                                                              ).or(CalComSchema),
                                                            ).or(ChatNodeSchema),
                                                          ).or(QrCodeSchema),
                                                        ).or(
                                                          type({
                                                            id: 'string',
                                                            'outgoingEdgeId?': 'string',
                                                            type: "'dify-ai'",
                                                            'options?': type(
                                                              type(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  'action?': 'unknown',
                                                                }),
                                                              ).or(
                                                                type({
                                                                  'credentialsId?': 'string',
                                                                  action: "'Create Chat Message'",
                                                                  'query?': 'string',
                                                                  'conversationVariableId?':
                                                                    'string',
                                                                  'user?': 'string',
                                                                  'inputs?':
                                                                    type('unknown | null').array(),
                                                                  'responseMapping?': 'unknown',
                                                                }),
                                                              ),
                                                            ).or(QueryKnowledgeBaseSchema),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'mistral'",
                                                          'options?': type(
                                                            type(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                'action?': 'unknown',
                                                              }),
                                                            ).or(
                                                              type({
                                                                'credentialsId?': 'string',
                                                                action: "'Create chat completion'",
                                                                'model?': 'string',
                                                                'messages?':
                                                                  type('unknown | null').array(),
                                                                'tools?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
                                                            }),
                                                          ),
                                                        }),
                                                      ),
                                                    ).or(ElevenlabsSchema),
                                                  ).or(
                                                    type({
                                                      id: 'string',
                                                      'outgoingEdgeId?': 'string',
                                                      type: "'anthropic'",
                                                      'options?': type(
                                                        type(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            'action?': 'unknown',
                                                          }),
                                                        ).or(
                                                          type({
                                                            'credentialsId?': 'string',
                                                            action: "'Create Chat Message'",
                                                            'model?': 'string',
                                                            'messages?':
                                                              type('unknown | null').array(),
                                                            'tools?':
                                                              type('unknown | null').array(),
                                                            'systemMessage?': 'string',
                                                            'temperature?': 'unknown',
                                                            'maxTokens?': 'unknown',
                                                            'responseMapping?':
                                                              type('unknown | null').array(),
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'credentialsId?': 'string',
                                                          action: "'Generate variables'",
                                                          'model?': 'string',
                                                          'prompt?': 'string',
                                                          'variablesToExtract?':
                                                            type('unknown | null').array(),
                                                        }),
                                                      ),
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    id: 'string',
                                                    'outgoingEdgeId?': 'string',
                                                    type: "'together-ai'",
                                                    'options?': type(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        'action?': 'unknown',
                                                      }),
                                                    ).or(
                                                      type({
                                                        'credentialsId?': 'string',
                                                        action: "'Create chat completion'",
                                                        'model?': 'string',
                                                        'messages?': type('unknown | null').array(),
                                                        'tools?': type('unknown | null').array(),
                                                        'temperature?': 'unknown',
                                                        'responseMapping?':
                                                          type('unknown | null').array(),
                                                      }),
                                                    ),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'open-router'",
                                                  'options?': type(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      'action?': 'unknown',
                                                    }),
                                                  ).or(
                                                    type({
                                                      'credentialsId?': 'string',
                                                      action: "'Create chat completion'",
                                                      'model?': 'string',
                                                      'messages?': type('unknown | null').array(),
                                                      'tools?': type('unknown | null').array(),
                                                      'temperature?': 'unknown',
                                                      'responseMapping?':
                                                        type('unknown | null').array(),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                            ).or(NocodbSchema),
                                          ).or(SegmentSchema),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'groq'",
                                            'options?': type(
                                              type({
                                                'credentialsId?': 'string',
                                                'action?': 'unknown',
                                              }),
                                            ).or(
                                              type({
                                                'credentialsId?': 'string',
                                                action: "'Create chat completion'",
                                                'model?': 'string',
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'temperature?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          }),
                                        ),
                                      ).or(ZendeskSchema),
                                    ).or(PosthogSchema),
                                  ).or(
                                    type({
                                      id: 'string',
                                      'outgoingEdgeId?': 'string',
                                      type: "'perplexity'",
                                      'options?': type(
                                        type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Create chat completion'",
                                          'model?': 'string',
                                          'messages?': type('unknown | null').array(),
                                          'tools?': type('unknown | null').array(),
                                          'temperature?': 'unknown',
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    id: 'string',
                                    'outgoingEdgeId?': 'string',
                                    type: "'deepseek'",
                                    'options?': type(
                                      type({ 'credentialsId?': 'string', 'action?': 'unknown' }),
                                    ).or(
                                      type({
                                        'credentialsId?': 'string',
                                        action: "'Create chat completion'",
                                        'model?': 'string',
                                        'messages?': type('unknown | null').array(),
                                        'tools?': type('unknown | null').array(),
                                        'temperature?': 'unknown',
                                        'responseMapping?': type('unknown | null').array(),
                                      }),
                                    ),
                                  }),
                                ),
                              ).or(
                                type({
                                  id: 'string',
                                  'outgoingEdgeId?': 'string',
                                  type: "'blink'",
                                  'options?': type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            'credentialsId?': 'string',
                                            'action?': 'unknown',
                                          }),
                                        ).or(GetUsersSchema),
                                      ).or(
                                        type({
                                          'credentialsId?': 'string',
                                          action: "'Send Feed Event'",
                                          'categoryId?': 'string',
                                          'ribbonColor?': 'string',
                                          'sections?': type('unknown | null').array(),
                                          'allowComments?': 'boolean',
                                          'allowReactions?': 'boolean',
                                          'userIds?': type('unknown | null').array(),
                                          'groupIds?': type('unknown | null').array(),
                                          'pushNotification?': type({
                                            'title?': 'unknown',
                                            'text?': 'unknown',
                                          }),
                                          'responseMapping?': type('unknown | null').array(),
                                        }),
                                      ),
                                    ).or(SendChatMessageSchema),
                                  ).or(
                                    type({
                                      'credentialsId?': 'string',
                                      action: "'Redirect'",
                                      'url?': 'string',
                                    }),
                                  ),
                                }),
                              ),
                            ).or(GmailSchema),
                          ),
                        ).array(),
                      }),
                    ).array(),
                    edges: type(
                      type({
                        id: 'string',
                        from: type(
                          type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                        ).or(type({ eventId: 'string' })),
                        to: type({ groupId: 'string', 'blockId?': 'string' }),
                      }),
                    ).array(),
                    variables: type(
                      type({
                        id: 'string',
                        name: 'string',
                        'isSessionVariable?': 'boolean',
                        'value?': type(type('string').or(type('string | null').array())).or('null'),
                      }),
                    ).array(),
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    selectedThemeTemplateId: 'string | null',
                    settings: type({
                      'general?': type({
                        'isBrandingEnabled?': 'boolean',
                        'isTypingEmulationEnabled?': 'boolean',
                        'isInputPrefillEnabled?': 'boolean',
                        'isHideQueryParamsEnabled?': 'boolean',
                        'isNewResultOnRefreshEnabled?': 'boolean',
                        'rememberUser?': type({
                          'isEnabled?': 'boolean',
                          'storage?': "'session' | 'local'",
                        }),
                        'systemMessages?': type({
                          'invalidMessage?': 'string',
                          'botClosed?': 'string',
                          'networkErrorTitle?': 'string',
                          'networkErrorMessage?': 'string',
                          'popupBlockedTitle?': 'string',
                          'popupBlockedDescription?': 'string',
                          'popupBlockedButtonLabel?': 'string',
                          'fileUploadError?': 'string',
                          'fileUploadSizeError?': 'string',
                          'whatsAppPictureChoiceSelectLabel?': 'string',
                        }),
                      }),
                      'typingEmulation?': type({
                        'enabled?': 'boolean',
                        'speed?': 'number',
                        'maxDelay?': 'number',
                        'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                        'isDisabledOnFirstMessage?': 'boolean',
                      }),
                      'metadata?': type({
                        'title?': 'string',
                        'description?': 'string',
                        'imageUrl?': 'string',
                        'favIconUrl?': 'string',
                        'customHeadCode?': 'string',
                        'googleTagManagerId?': 'string',
                        'allowIndexing?': 'boolean',
                      }),
                      'whatsApp?': 'unknown',
                      'publicShare?': type({ 'isEnabled?': 'boolean' }),
                      'security?': type({ 'allowedOrigins?': 'string[]' }),
                    }),
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    icon: 'string | null',
                    folderId: 'string | null',
                    publicId: 'string | null',
                    customDomain: 'string | null',
                    workspaceId: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    resultsTablePreferences: type(
                      type({
                        columnsOrder: 'string[]',
                        columnsVisibility: type({ '[string]': 'boolean' }),
                        columnsWidth: type({ '[string]': 'number' }),
                      }),
                    ).or('null'),
                    isArchived: 'boolean',
                    isClosed: 'boolean',
                    whatsAppCredentialsId: 'string | null',
                    riskLevel: 'number | null',
                    spaceId: 'string | null',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
        'typebot?': type(
          type({
            version: "'6' | '6.1'",
            name: 'string',
            events: type([
              type({
                id: 'string',
                'outgoingEdgeId?': 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                type: "'start'",
              }),
            ]),
            groups: type(
              type({
                id: 'string',
                title: 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                blocks: type(
                  type(
                    type(
                      type(
                        type(
                          type(StartSchema).or(
                            type(
                              type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(
                                EmbedSchema,
                              ),
                            ).or(AudioSchema),
                          ),
                        ).or(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(type(TextInputSchema).or(EmailInputSchema)).or(
                                                NumberInputSchema,
                                              ),
                                            ).or(UrlInputSchema),
                                          ).or(PhoneNumberInputSchema),
                                        ).or(DateInputSchema),
                                      ).or(TimeInputSchema),
                                    ).or(PaymentInputSchema),
                                  ).or(RatingInputSchema),
                                ).or(CardsSchema),
                              ).or(ChoiceInputSchema),
                            ).or(FileInputSchema),
                          ).or(PictureChoiceInputSchema),
                        ),
                      ).or(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(type(CodeSchema).or(RedirectSchema)).or(
                                        SetVariableSchema,
                                      ),
                                    ).or(TypebotLinkSchema),
                                  ).or(WaitSchema),
                                ).or(JumpSchema),
                              ).or(ReturnSchema),
                            ).or(ConditionSchema),
                          ).or(AbTestSchema),
                        ).or(WebhookSchema),
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(
                                      OpenaiSchema,
                                    ),
                                  ).or(EmailSchema),
                                ).or(PixelSchema),
                              ).or(GoogleSheetsSchema),
                            ).or(MakeComSchema),
                          ).or(PabblySchema),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
                            'options?': type({
                              'variablesForTest?': 'unknown[]',
                              'responseVariableMapping?': 'unknown[]',
                              'isCustomBody?': 'boolean',
                              'isExecutedOnClient?': 'boolean',
                              'webhook?': type({
                                'queryParams?': 'unknown',
                                'headers?': 'unknown',
                                'method?': 'unknown',
                                'url?': 'unknown',
                                'body?': 'unknown',
                              }),
                              'timeout?': 'number >= 1 & number <= 120',
                              'proxyCredentialsId?': 'string',
                            }),
                          }),
                        ),
                      ).or(ZapierSchema),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type({
                                                          id: 'string',
                                                          'outgoingEdgeId?': 'string',
                                                          type: "'openai'",
                                                          'options?': type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type({
                                                                        'baseUrl?': 'unknown',
                                                                        'apiVersion?': 'unknown',
                                                                        'credentialsId?': 'unknown',
                                                                        'action?': 'unknown',
                                                                      }),
                                                                    ).or(
                                                                      type({
                                                                        'baseUrl?': 'unknown',
                                                                        'apiVersion?': 'unknown',
                                                                        'credentialsId?': 'unknown',
                                                                        'action?': 'unknown',
                                                                        'model?': 'unknown',
                                                                        'messages?': 'unknown',
                                                                        'tools?': 'unknown',
                                                                        'temperature?': 'unknown',
                                                                        'responseMapping?':
                                                                          'unknown',
                                                                      }),
                                                                    ),
                                                                  ).or(AskAssistantSchema),
                                                                ).or(AskModelSchema),
                                                              ).or(GenerateVariablesSchema),
                                                            ).or(
                                                              type({
                                                                'baseUrl?': 'unknown',
                                                                'apiVersion?': 'unknown',
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                                'model?': 'unknown',
                                                                'input?': 'unknown',
                                                                'instructions?': 'unknown',
                                                                'voice?': 'unknown',
                                                                'saveUrlInVariableId?': 'unknown',
                                                              }),
                                                            ),
                                                          ).or(CreateTranscriptionSchema),
                                                        }),
                                                      ).or(CalComSchema),
                                                    ).or(ChatNodeSchema),
                                                  ).or(QrCodeSchema),
                                                ).or(DifyAiSchema),
                                              ).or(MistralSchema),
                                            ).or(ElevenlabsSchema),
                                          ).or(AnthropicSchema),
                                        ).or(TogetherAiSchema),
                                      ).or(OpenRouterSchema),
                                    ).or(NocodbSchema),
                                  ).or(SegmentSchema),
                                ).or(GroqSchema),
                              ).or(ZendeskSchema),
                            ).or(PosthogSchema),
                          ).or(PerplexitySchema),
                        ).or(DeepseekSchema),
                      ).or(BlinkSchema),
                    ).or(GmailSchema),
                  ),
                ).array(),
              }),
            ).array(),
            edges: type(
              type({
                id: 'string',
                from: type(
                  type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                ).or(type({ eventId: 'string' })),
                to: type({ groupId: 'string', 'blockId?': 'string' }),
              }),
            ).array(),
            variables: type(
              type({
                id: 'string',
                name: 'string',
                'isSessionVariable?': 'boolean',
                'value?': type(type('string').or(type('string | null').array())).or('null'),
              }),
            ).array(),
            theme: type({
              'general?': type({
                'font?': type('string').or(
                  type(GoogleSchema).or(
                    type({
                      type: "'Custom'",
                      'family?': 'string',
                      'css?': 'string',
                      'url?': type('string').describe('Deprecated, use `css` instead'),
                    }),
                  ),
                ),
                'background?': type({
                  'type?': "'Color' | 'Image' | 'None'",
                  'content?': 'string',
                }),
                'progressBar?': type({
                  'isEnabled?': 'boolean',
                  'color?': 'string',
                  'backgroundColor?': 'string',
                  'placement?': "'Top' | 'Bottom'",
                  'thickness?': 'number',
                  'position?': "'fixed' | 'absolute'",
                }),
              }),
              'chat?': type({
                'container?': type({
                  'maxWidth?': 'string',
                  'maxHeight?': 'string',
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'hostBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'guestBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'buttons?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'inputs?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                  'placeholderColor?': 'string',
                }),
                'roundness?': type("'none' | 'medium' | 'large'").describe(
                  'Deprecated, use `container.border.roundeness` instead',
                ),
                'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
              }),
              'customCss?': 'string',
            }),
            settings: type({
              'general?': type({
                'isBrandingEnabled?': 'boolean',
                'isTypingEmulationEnabled?': 'boolean',
                'isInputPrefillEnabled?': 'boolean',
                'isHideQueryParamsEnabled?': 'boolean',
                'isNewResultOnRefreshEnabled?': 'boolean',
                'rememberUser?': type({
                  'isEnabled?': 'boolean',
                  'storage?': "'session' | 'local'",
                }),
                'systemMessages?': type({
                  'invalidMessage?': 'string',
                  'botClosed?': 'string',
                  'networkErrorTitle?': 'string',
                  'networkErrorMessage?': 'string',
                  'popupBlockedTitle?': 'string',
                  'popupBlockedDescription?': 'string',
                  'popupBlockedButtonLabel?': 'string',
                  'fileUploadError?': 'string',
                  'fileUploadSizeError?': 'string',
                  'whatsAppPictureChoiceSelectLabel?': 'string',
                }),
              }),
              'typingEmulation?': type({
                'enabled?': 'boolean',
                'speed?': 'number',
                'maxDelay?': 'number',
                'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                'isDisabledOnFirstMessage?': 'boolean',
              }),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'imageUrl?': 'string',
                'favIconUrl?': 'string',
                'customHeadCode?': 'string',
                'googleTagManagerId?': 'string',
                'allowIndexing?': 'boolean',
              }),
              'whatsApp?': type({
                'isEnabled?': 'boolean',
                'startCondition?': type({
                  'logicalOperator?': "'OR' | 'AND'",
                  comparisons: type(
                    type({
                      id: 'string',
                      'comparisonOperator?':
                        "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                      'value?': 'string',
                    }),
                  ).array(),
                }),
                'sessionExpiryTimeout?': type('number >= 0.01 & number <= 48').describe(
                  'Expiration delay in hours after latest interaction',
                ),
                'errorAndMarketingStatusWebhookForwardUrl?': 'string.url',
                'isWebhookForwardingEnabled?': 'boolean',
                'webhookForwardingEventTypes?': type(
                  "'all' | 'errorStatuses' | 'marketingStatuses'",
                ).array(),
              }),
              'publicShare?': type({ 'isEnabled?': 'boolean' }),
              'security?': type({ 'allowedOrigins?': 'string[]' }),
            }),
            icon: 'string | null',
            folderId: 'string | null',
            'resultsTablePreferences?': type(
              type({
                columnsOrder: 'string[]',
                columnsVisibility: type({ '[string]': 'boolean' }),
                columnsWidth: type({ '[string]': 'number' }),
              }),
            ).or('null'),
            'selectedThemeTemplateId?': 'string | null',
            'workspaceId?': 'string',
            'id?': 'string',
          }),
        ).or(
          type({
            version: "'3' | '4' | '5'",
            name: 'string',
            events: 'null',
            groups: type(
              type({
                id: 'string',
                title: 'string',
                graphCoordinates: type({ x: 'number', y: 'number' }),
                blocks: type(
                  type(
                    type(
                      type(
                        type(StartSchema).or(
                          type(
                            type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(
                              EmbedSchema,
                            ),
                          ).or(AudioSchema),
                        ),
                      ).or(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
                                              NumberInputSchema,
                                            ),
                                          ).or(UrlInputSchema),
                                        ).or(PhoneNumberInputSchema),
                                      ).or(DateInputSchema),
                                    ).or(TimeInputSchema),
                                  ).or(PaymentInputSchema),
                                ).or(RatingInputSchema),
                              ).or(CardsSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'choice input'",
                                items: type(
                                  type({
                                    'id?': 'unknown',
                                    'blockId?': 'unknown',
                                    'outgoingEdgeId?': 'unknown',
                                    'content?': 'unknown',
                                    'value?': 'unknown',
                                    'displayCondition?': 'unknown',
                                  }),
                                ).array(),
                                'options?': type({
                                  'variableId?': 'string',
                                  'isMultipleChoice?': 'boolean',
                                  'buttonLabel?': 'string',
                                  'dynamicVariableId?': 'string',
                                  'isSearchable?': 'boolean',
                                  'searchInputPlaceholder?': 'string',
                                  'areInitialSearchButtonsVisible?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              id: 'string',
                              'outgoingEdgeId?': 'string',
                              type: "'file input'",
                              'options?': type({
                                'variableId?': 'string',
                                'isRequired?': 'boolean',
                                'isMultipleAllowed?': 'boolean',
                                'labels?': type({
                                  'placeholder?': 'unknown',
                                  'button?': 'unknown',
                                  'clear?': 'unknown',
                                  'skip?': 'unknown',
                                  'success?': 'unknown',
                                }),
                                'allowedFileTypes?': type({
                                  'isEnabled?': 'unknown',
                                  'types?': 'unknown',
                                }),
                                'capture?': "'environment' | 'user'",
                                'sizeLimit?': 'number',
                                'visibility?': "'Auto' | 'Public' | 'Private'",
                              }),
                            }),
                          ),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'picture choice input'",
                            items: type(
                              type({
                                'id?': 'unknown',
                                'blockId?': 'unknown',
                                'outgoingEdgeId?': 'unknown',
                                'pictureSrc?': 'unknown',
                                'title?': 'unknown',
                                'description?': 'unknown',
                                'value?': 'unknown',
                                'displayCondition?': 'unknown',
                              }),
                            ).array(),
                            'options?': type({
                              'variableId?': 'string',
                              'isMultipleChoice?': 'boolean',
                              'isSearchable?': 'boolean',
                              'buttonLabel?': 'string',
                              'searchInputPlaceholder?': 'string',
                              'dynamicItems?': type({
                                'isEnabled?': 'unknown',
                                'titlesVariableId?': 'unknown',
                                'descriptionsVariableId?': 'unknown',
                                'pictureSrcsVariableId?': 'unknown',
                              }),
                            }),
                          }),
                        ),
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema),
                                ).or(TypebotLinkSchema),
                              ).or(WaitSchema),
                            ).or(JumpSchema),
                          ).or(ReturnSchema),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'Condition'",
                            items: type(
                              type({
                                'id?': 'unknown',
                                'blockId?': 'unknown',
                                'outgoingEdgeId?': 'unknown',
                                'content?': 'unknown',
                              }),
                            ).array(),
                            'options?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: "'AB test'",
                          items: type([
                            type({
                              'id?': 'unknown',
                              'blockId?': 'unknown',
                              'outgoingEdgeId?': 'unknown',
                              'path?': 'unknown',
                            }),
                            type({
                              'id?': 'unknown',
                              'blockId?': 'unknown',
                              'outgoingEdgeId?': 'unknown',
                              'path?': 'unknown',
                            }),
                          ]),
                          'options?': type({ 'aPercent?': 'number >= 0 & number <= 100' }),
                        }),
                      ),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(
                                    OpenaiSchema,
                                  ),
                                ).or(EmailSchema),
                              ).or(PixelSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'Google Sheets'",
                                'options?': type(
                                  type(
                                    type(
                                      type({
                                        'credentialsId?': 'unknown',
                                        'sheetId?': 'unknown',
                                        'spreadsheetId?': 'unknown',
                                        'action?': 'unknown',
                                        'referenceCell?': 'unknown',
                                        'filter?': 'unknown',
                                        'cellsToExtract?': 'unknown',
                                        'totalRowsToExtract?': 'unknown',
                                      }),
                                    ).or(InsertARowSchema),
                                  ).or(
                                    type({
                                      'credentialsId?': 'unknown',
                                      'sheetId?': 'unknown',
                                      'spreadsheetId?': 'unknown',
                                      'action?': 'unknown',
                                      'cellsToUpsert?': 'unknown',
                                      'referenceCell?': 'unknown',
                                      'filter?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'credentialsId?': 'unknown',
                                    'sheetId?': 'unknown',
                                    'spreadsheetId?': 'unknown',
                                    'action?': 'unknown',
                                  }),
                                ),
                              }),
                            ),
                          ).or(
                            type({
                              id: 'string',
                              'outgoingEdgeId?': 'string',
                              type: "'Make.com'",
                              'options?': type({
                                'variablesForTest?': 'unknown[]',
                                'responseVariableMapping?': 'unknown[]',
                                'isCustomBody?': 'boolean',
                                'isExecutedOnClient?': 'boolean',
                                'webhook?': type({
                                  'id?': 'unknown',
                                  'queryParams?': 'unknown',
                                  'headers?': 'unknown',
                                  'method?': 'unknown',
                                  'url?': 'unknown',
                                  'body?': 'unknown',
                                }),
                                'timeout?': 'number >= 1 & number <= 120',
                                'proxyCredentialsId?': 'string',
                              }),
                              'webhookId?': 'string',
                            }),
                          ),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'Pabbly'",
                            'options?': type({
                              'variablesForTest?': 'unknown[]',
                              'responseVariableMapping?': 'unknown[]',
                              'isCustomBody?': 'boolean',
                              'isExecutedOnClient?': 'boolean',
                              'webhook?': type({
                                'id?': 'unknown',
                                'queryParams?': 'unknown',
                                'headers?': 'unknown',
                                'method?': 'unknown',
                                'url?': 'unknown',
                                'body?': 'unknown',
                              }),
                              'timeout?': 'number >= 1 & number <= 120',
                              'proxyCredentialsId?': 'string',
                            }),
                            'webhookId?': 'string',
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
                          'options?': type({
                            'variablesForTest?': 'unknown[]',
                            'responseVariableMapping?': 'unknown[]',
                            'isCustomBody?': 'boolean',
                            'isExecutedOnClient?': 'boolean',
                            'webhook?': type({
                              'id?': 'unknown',
                              'queryParams?': 'unknown',
                              'headers?': 'unknown',
                              'method?': 'unknown',
                              'url?': 'unknown',
                              'body?': 'unknown',
                            }),
                            'timeout?': 'number >= 1 & number <= 120',
                            'proxyCredentialsId?': 'string',
                          }),
                          'webhookId?': 'string',
                        }),
                      ),
                    ).or(
                      type({
                        id: 'string',
                        'outgoingEdgeId?': 'string',
                        type: "'Zapier'",
                        'options?': type({
                          'variablesForTest?': 'unknown[]',
                          'responseVariableMapping?': 'unknown[]',
                          'isCustomBody?': 'boolean',
                          'isExecutedOnClient?': 'boolean',
                          'webhook?': type({
                            'id?': 'unknown',
                            'queryParams?': 'unknown',
                            'headers?': 'unknown',
                            'method?': 'unknown',
                            'url?': 'unknown',
                            'body?': 'unknown',
                          }),
                          'timeout?': 'number >= 1 & number <= 120',
                          'proxyCredentialsId?': 'string',
                        }),
                        'webhookId?': 'string',
                      }),
                    ),
                  ),
                ).array(),
              }),
            ).array(),
            edges: type(
              type({
                id: 'string',
                from: type(
                  type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' }),
                ).or(type({ eventId: 'string' })),
                to: type({ groupId: 'string', 'blockId?': 'string' }),
              }),
            ).array(),
            variables: type(
              type({
                id: 'string',
                name: 'string',
                'isSessionVariable?': 'boolean',
                'value?': type(type('string').or(type('string | null').array())).or('null'),
              }),
            ).array(),
            theme: type({
              'general?': type({
                'font?': type('string').or(
                  type(GoogleSchema).or(
                    type({
                      type: "'Custom'",
                      'family?': 'string',
                      'css?': 'string',
                      'url?': type('string').describe('Deprecated, use `css` instead'),
                    }),
                  ),
                ),
                'background?': type({
                  'type?': "'Color' | 'Image' | 'None'",
                  'content?': 'string',
                }),
                'progressBar?': type({
                  'isEnabled?': 'boolean',
                  'color?': 'string',
                  'backgroundColor?': 'string',
                  'placement?': "'Top' | 'Bottom'",
                  'thickness?': 'number',
                  'position?': "'fixed' | 'absolute'",
                }),
              }),
              'chat?': type({
                'container?': type({
                  'maxWidth?': 'string',
                  'maxHeight?': 'string',
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                'hostBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'guestBubbles?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'buttons?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                }),
                'inputs?': type({
                  'backgroundColor?': 'string',
                  'color?': 'string',
                  'blur?': 'number',
                  'opacity?': 'number >= 0 & number <= 1',
                  'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                  'border?': type({
                    'thickness?': 'number',
                    'color?': 'string',
                    'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                    'customRoundeness?': 'number',
                    'opacity?': 'number >= 0 & number <= 1',
                  }),
                  'placeholderColor?': 'string',
                }),
                'roundness?': type("'none' | 'medium' | 'large'").describe(
                  'Deprecated, use `container.border.roundeness` instead',
                ),
                'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
              }),
              'customCss?': 'string',
            }),
            settings: type({
              'general?': type({
                'isBrandingEnabled?': 'boolean',
                'isTypingEmulationEnabled?': 'boolean',
                'isInputPrefillEnabled?': 'boolean',
                'isHideQueryParamsEnabled?': 'boolean',
                'isNewResultOnRefreshEnabled?': 'boolean',
                'rememberUser?': type({
                  'isEnabled?': 'boolean',
                  'storage?': "'session' | 'local'",
                }),
                'systemMessages?': type({
                  'invalidMessage?': 'string',
                  'botClosed?': 'string',
                  'networkErrorTitle?': 'string',
                  'networkErrorMessage?': 'string',
                  'popupBlockedTitle?': 'string',
                  'popupBlockedDescription?': 'string',
                  'popupBlockedButtonLabel?': 'string',
                  'fileUploadError?': 'string',
                  'fileUploadSizeError?': 'string',
                  'whatsAppPictureChoiceSelectLabel?': 'string',
                }),
              }),
              'typingEmulation?': type({
                'enabled?': 'boolean',
                'speed?': 'number',
                'maxDelay?': 'number',
                'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                'isDisabledOnFirstMessage?': 'boolean',
              }),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'imageUrl?': 'string',
                'favIconUrl?': 'string',
                'customHeadCode?': 'string',
                'googleTagManagerId?': 'string',
                'allowIndexing?': 'boolean',
              }),
              'whatsApp?': type({
                'isEnabled?': 'boolean',
                'startCondition?': type({
                  'logicalOperator?': "'OR' | 'AND'",
                  comparisons: type(
                    type({
                      id: 'string',
                      'comparisonOperator?':
                        "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                      'value?': 'string',
                    }),
                  ).array(),
                }),
                'sessionExpiryTimeout?': type('number >= 0.01 & number <= 48').describe(
                  'Expiration delay in hours after latest interaction',
                ),
                'errorAndMarketingStatusWebhookForwardUrl?': 'string.url',
                'isWebhookForwardingEnabled?': 'boolean',
                'webhookForwardingEventTypes?': type(
                  "'all' | 'errorStatuses' | 'marketingStatuses'",
                ).array(),
              }),
              'publicShare?': type({ 'isEnabled?': 'boolean' }),
              'security?': type({ 'allowedOrigins?': 'string[]' }),
            }),
            icon: 'string | null',
            folderId: 'string | null',
            'resultsTablePreferences?': type(
              type({
                columnsOrder: 'string[]',
                columnsVisibility: type({ '[string]': 'boolean' }),
                columnsWidth: type({ '[string]': 'number' }),
              }),
            ).or('null'),
            'selectedThemeTemplateId?': 'string | null',
            'workspaceId?': 'string',
            'id?': 'string',
          }),
        ),
        'templateSlug?': 'string',
        'folderId?': 'string | null',
        'fromTemplate?': 'string',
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
                type({
                  webhookBlocks: type(
                    type({
                      id: 'string',
                      type: "'Webhook' | 'Zapier' | 'Make.com' | 'Pabbly'",
                      label: 'string',
                      'url?': 'string',
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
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
                type({
                  resultExample: type({ '[string]': 'unknown' }).describe(
                    'Can contain any fields.',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string', blockId: 'string' })),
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
            'application/json': { schema: resolver(type({ id: 'string', url: 'string | null' })) },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string', blockId: 'string' })),
    validator('json', type({ url: 'string' })),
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
            'application/json': { schema: resolver(type({ id: 'string', url: 'string | null' })) },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string', blockId: 'string' })),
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
                type({
                  results: type(
                    type({
                      id: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      typebotId: 'string',
                      variables: type(
                        type({
                          id: 'string',
                          name: 'string',
                          'isSessionVariable?': 'boolean',
                          value: type('string').or(type('string | null').array()),
                        }),
                      ).array(),
                      isCompleted: 'boolean',
                      hasStarted: 'boolean | null',
                      isArchived: 'boolean | null',
                      lastChatSessionId: 'string | null',
                      answers: type(
                        type({
                          blockId: 'string',
                          content: 'string',
                          'attachedFileUrls?': 'string[]',
                        }),
                      ).array(),
                    }),
                  ).array(),
                  'nextCursor?': 'number | null',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 500'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeFilter?':
          "'today' | 'last7Days' | 'last30Days' | 'monthToDate' | 'lastMonth' | 'yearToDate' | 'allTime'",
        'timeZone?': 'string',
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
          content: { 'application/json': { schema: resolver(type('unknown | unknown')) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'json',
      type({
        'resultIds?': type('string').describe(
          'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
        ),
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
                type({
                  result: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    typebotId: 'string',
                    variables: type(
                      type({
                        id: 'string',
                        name: 'string',
                        'isSessionVariable?': 'boolean',
                        value: type('string').or(type('string | null').array()),
                      }),
                    ).array(),
                    isCompleted: 'boolean',
                    hasStarted: 'boolean | null',
                    isArchived: 'boolean | null',
                    lastChatSessionId: 'string | null',
                    answers: type(
                      type({
                        blockId: 'string',
                        content: 'string',
                        'attachedFileUrls?': 'string[]',
                      }),
                    ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
        resultId: type('string').describe(
          'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
        ),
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
                type({
                  transcript: type(
                    type({
                      role: "'bot' | 'user'",
                      type: "'text' | 'image' | 'video' | 'audio'",
                      'text?': 'string',
                      'image?': 'string',
                      'video?': 'string',
                      'audio?': 'string',
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
        resultId: type('string').describe(
          'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
        ),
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
                type({
                  logs: type(
                    type({
                      id: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      resultId: 'string',
                      status: 'string',
                      description: 'string',
                      details: 'string | null',
                      context: 'string | null',
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
        resultId: 'string',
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
                type({
                  themeTemplates: type(
                    type({
                      id: 'string',
                      name: 'string',
                      theme: type({
                        'general?': type({
                          'font?': type('string').or(
                            type(GoogleSchema).or(
                              type({
                                type: "'Custom'",
                                'family?': 'string',
                                'css?': 'string',
                                'url?': type('string').describe('Deprecated, use `css` instead'),
                              }),
                            ),
                          ),
                          'background?': type({
                            'type?': "'Color' | 'Image' | 'None'",
                            'content?': 'string',
                          }),
                          'progressBar?': type({
                            'isEnabled?': 'boolean',
                            'color?': 'string',
                            'backgroundColor?': 'string',
                            'placement?': "'Top' | 'Bottom'",
                            'thickness?': 'number',
                            'position?': "'fixed' | 'absolute'",
                          }),
                        }),
                        'chat?': type({
                          'container?': type({
                            'maxWidth?': 'string',
                            'maxHeight?': 'string',
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                          'hostBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'guestBubbles?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'buttons?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                          }),
                          'inputs?': type({
                            'backgroundColor?': 'string',
                            'color?': 'string',
                            'blur?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                            'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                            'border?': type({
                              'thickness?': 'number',
                              'color?': 'string',
                              'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                              'customRoundeness?': 'number',
                              'opacity?': 'number >= 0 & number <= 1',
                            }),
                            'placeholderColor?': 'string',
                          }),
                          'roundness?': type("'none' | 'medium' | 'large'").describe(
                            'Deprecated, use `container.border.roundeness` instead',
                          ),
                          'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                        }),
                        'customCss?': 'string',
                      }),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('query', type({ workspaceId: 'string' })),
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
                type({
                  themeTemplate: type({
                    id: 'string',
                    name: 'string',
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    workspaceId: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ themeTemplateId: 'string' })),
    validator(
      'json',
      type({
        workspaceId: 'string',
        name: 'string',
        theme: type({
          'general?': type({
            'font?': type('string').or(
              type(GoogleSchema).or(
                type({
                  type: "'Custom'",
                  'family?': 'string',
                  'css?': 'string',
                  'url?': type('string').describe('Deprecated, use `css` instead'),
                }),
              ),
            ),
            'background?': type({ 'type?': "'Color' | 'Image' | 'None'", 'content?': 'string' }),
            'progressBar?': type({
              'isEnabled?': 'boolean',
              'color?': 'string',
              'backgroundColor?': 'string',
              'placement?': "'Top' | 'Bottom'",
              'thickness?': 'number',
              'position?': "'fixed' | 'absolute'",
            }),
          }),
          'chat?': type({
            'container?': type({
              'maxWidth?': 'string',
              'maxHeight?': 'string',
              'backgroundColor?': 'string',
              'color?': 'string',
              'blur?': 'number',
              'opacity?': 'number >= 0 & number <= 1',
              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
              'border?': type({
                'thickness?': 'number',
                'color?': 'string',
                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                'customRoundeness?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
              }),
            }),
            'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
            'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
            'hostBubbles?': type({
              'backgroundColor?': 'string',
              'color?': 'string',
              'blur?': 'number',
              'opacity?': 'number >= 0 & number <= 1',
              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
              'border?': type({
                'thickness?': 'number',
                'color?': 'string',
                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                'customRoundeness?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
              }),
            }),
            'guestBubbles?': type({
              'backgroundColor?': 'string',
              'color?': 'string',
              'blur?': 'number',
              'opacity?': 'number >= 0 & number <= 1',
              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
              'border?': type({
                'thickness?': 'number',
                'color?': 'string',
                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                'customRoundeness?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
              }),
            }),
            'buttons?': type({
              'backgroundColor?': 'string',
              'color?': 'string',
              'blur?': 'number',
              'opacity?': 'number >= 0 & number <= 1',
              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
              'border?': type({
                'thickness?': 'number',
                'color?': 'string',
                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                'customRoundeness?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
              }),
            }),
            'inputs?': type({
              'backgroundColor?': 'string',
              'color?': 'string',
              'blur?': 'number',
              'opacity?': 'number >= 0 & number <= 1',
              'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
              'border?': type({
                'thickness?': 'number',
                'color?': 'string',
                'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                'customRoundeness?': 'number',
                'opacity?': 'number >= 0 & number <= 1',
              }),
              'placeholderColor?': 'string',
            }),
            'roundness?': type("'none' | 'medium' | 'large'").describe(
              'Deprecated, use `container.border.roundeness` instead',
            ),
            'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
          }),
          'customCss?': 'string',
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
                type({
                  themeTemplate: type({
                    id: 'string',
                    name: 'string',
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    workspaceId: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ themeTemplateId: 'string' })),
    validator('json', type({ workspaceId: 'string' })),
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
                type({
                  collaborators: type(
                    type({
                      type: "'READ' | 'WRITE' | 'FULL_ACCESS'",
                      userId: 'string',
                      typebotId: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      updatedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      user: type({
                        name: 'string | null',
                        image: 'string | null',
                        email: 'string | null',
                      }),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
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
                type({
                  customDomains: type(
                    type({
                      'name?': 'unknown',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('query', type({ workspaceId: 'string' })),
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
                type({
                  customDomain: type({
                    'name?': 'unknown',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', type({ workspaceId: 'string', name: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ message: "'success'" })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ workspaceId: 'string' })),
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
                type({
                  status:
                    "'Valid Configuration' | 'Invalid Configuration' | 'Domain Not Found' | 'Pending Verification' | 'Unknown Error'",
                  domainJson: type({
                    name: 'string',
                    apexName: 'string',
                    projectId: 'string',
                    redirect: 'string | null',
                    redirectStatusCode: 'number | null',
                    gitBranch: 'string | null',
                    updatedAt: 'number | null',
                    createdAt: 'number | null',
                    verified: 'boolean',
                    'verification?': type(
                      type({ type: 'string', domain: 'string', value: 'string', reason: 'string' }),
                    ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ name: 'string' })),
    validator('query', type({ workspaceId: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('number')) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ 'hub.challenge': 'string', 'hub.verify_token': 'string' })),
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
          content: { 'application/json': { schema: resolver(type("'Message received'")) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('header', type({ 'x-hub-signature-256?': 'string' })),
    validator('json', type('string')),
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
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ typebotId: 'string' })),
    validator(
      'json',
      type({
        to: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'startFrom?': type(type({ type: "'group'", groupId: 'string' })).or(
          type({ type: "'event'", eventId: 'string' }),
        ),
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
                type({
                  folder: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    parentFolderId: 'string | null',
                    workspaceId: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ folderId: 'string' })),
    validator('query', type({ workspaceId: 'string' })),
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
                type({
                  folder: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    parentFolderId: 'string | null',
                    workspaceId: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ folderId: 'string' })),
    validator('json', type({ workspaceId: 'string' })),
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
                type({
                  folder: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    parentFolderId: 'string | null',
                    workspaceId: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ folderId: 'string' })),
    validator(
      'json',
      type({
        workspaceId: 'string',
        folder: type({ 'name?': 'string', 'parentFolderId?': 'string | null' }),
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
                type({
                  folders: type(
                    type({
                      id: 'string',
                      name: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('query', type({ workspaceId: 'string', 'parentFolderId?': 'string' })),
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
                type({
                  folder: type({
                    id: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    updatedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    parentFolderId: 'string | null',
                    workspaceId: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      type({
        'id?': type('string').and(/^[0-9a-z]+$/),
        'folderName?': 'string',
        workspaceId: 'string',
        'parentFolderId?': 'string',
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
                type({
                  id: 'string',
                  name: 'string | null',
                  email: 'string',
                  image: 'string | null',
                  company: 'string | null',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  lastActivityAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  graphNavigation: "'MOUSE' | 'TRACKPAD' | null",
                  preferredAppAppearance: 'string | null',
                  displayedInAppNotifications: type(type({ '[string]': 'boolean' })).or('null'),
                  groupTitlesAutoGeneration: type(
                    type({
                      'isEnabled?': 'boolean',
                      'provider?': 'string',
                      'credentialsId?': 'string',
                      'model?': 'string',
                      'prompt?': 'string',
                    }),
                  ).or('null'),
                  preferredLanguage: 'string | null',
                  termsAcceptedAt: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'json',
      type({
        updates: type({
          'onboardingCategories?': 'string[]',
          'displayedInAppNotifications?': type(type({ '[string]': 'boolean' })).or('null'),
          'groupTitlesAutoGeneration?': type(
            type({
              'isEnabled?': 'boolean',
              'provider?': 'string',
              'credentialsId?': 'string',
              'model?': 'string',
              'prompt?': 'string',
            }),
          ).or('null'),
          'name?': 'string | null',
          'image?': 'string | null',
          'company?': 'string | null',
          'graphNavigation?': "'MOUSE' | 'TRACKPAD' | null",
          'preferredAppAppearance?': 'string | null',
          'preferredLanguage?': 'string | null',
          'referral?': 'string | null',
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
                type({
                  apiTokens: type(
                    type({
                      id: 'string',
                      name: 'string',
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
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
                type({
                  apiToken: type({
                    id: 'string',
                    name: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    token: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('json', type({ name: 'string' })),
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
                type({
                  apiToken: type({
                    id: 'string',
                    name: 'string',
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    token: 'string',
                    ownerId: 'string',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ tokenId: 'string' })),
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
                type({
                  'lastMessageNewFormat?': type('string').describe(
                    'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                  ),
                  messages: type(
                    type(type({ id: 'string' })).and(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  type: "'text'",
                                  content: type(
                                    type({ type: "'richText'", 'richText?': 'unknown' }),
                                  ).or(type({ type: "'markdown'", markdown: 'string' })),
                                }),
                              ).or(
                                type({
                                  type: "'image'",
                                  content: type({
                                    'url?': 'string',
                                    'clickLink?': type({ 'url?': 'string', 'alt?': 'string' }),
                                  }),
                                }),
                              ),
                            ).or(
                              type({
                                type: "'video'",
                                content: type({
                                  'url?': 'string',
                                  'id?': 'string',
                                  'type?': "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                  'height?': 'unknown',
                                  'aspectRatio?': 'string',
                                  'maxWidth?': 'string',
                                  'queryParamsStr?': 'string',
                                  'areControlsDisplayed?': 'boolean',
                                  'isAutoplayEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              type: "'audio'",
                              content: type({ 'url?': 'string', 'isAutoplayEnabled?': 'boolean' }),
                            }),
                          ),
                        ).or(
                          type({
                            type: "'embed'",
                            content: type({
                              'url?': 'string',
                              'height?': 'unknown',
                              'waitForEvent?': type({
                                'isEnabled?': 'boolean',
                                'name?': 'string',
                                'saveDataInVariableId?': 'string',
                              }),
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          type: "'custom-embed'",
                          content: type({
                            'url?': 'string',
                            'waitForEventFunction?': type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                            initFunction: type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).array(),
                  'input?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(type(TextInputSchema).or(ChoiceInputSchema)).or(
                                            EmailInputSchema,
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'number input'",
                                            'options?': type({
                                              'variableId?': 'string',
                                              'labels?': type({
                                                'placeholder?': 'string',
                                                'button?': 'string',
                                              }),
                                              'min?': 'unknown',
                                              'max?': 'unknown',
                                              'step?': 'unknown',
                                              'locale?':
                                                type('string').and(/^[a-z]{2}(-[A-Z]{2})?$/),
                                              'style?':
                                                "'decimal' | 'currency' | 'percent' | 'unit'",
                                              'currency?': 'string',
                                              'unit?': type.enumerated(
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
                                              ),
                                            }),
                                          }),
                                        ),
                                      ).or(UrlInputSchema),
                                    ).or(PhoneNumberInputSchema),
                                  ).or(DateInputSchema),
                                ).or(TimeInputSchema),
                              ).or(PaymentInputSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'rating input'",
                                'options?': type({
                                  'variableId?': 'string',
                                  'buttonType?': "'Icons' | 'Numbers'",
                                  'length?': 'number',
                                  'startsAt?': 'unknown',
                                  'labels?': type({
                                    'left?': 'string',
                                    'right?': 'string',
                                    'button?': 'string',
                                  }),
                                  'customIcon?': type({
                                    'isEnabled?': 'boolean',
                                    'svg?': 'string',
                                  }),
                                  'isOneClickSubmitEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(FileInputSchema),
                        ).or(PictureChoiceInputSchema),
                      ).or(CardsSchema),
                    ).or(
                      type(
                        type(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'choice input'",
                            items: type(
                              type({
                                id: 'string',
                                'blockId?': 'string',
                                'outgoingEdgeId?': 'string',
                                'content?': 'string',
                                'value?': 'string',
                                'displayCondition?': type({
                                  'isEnabled?': 'boolean',
                                  'condition?': type({
                                    'logicalOperator?': "'OR' | 'AND'",
                                    'comparisons?': type(
                                      type({
                                        'id?': 'unknown',
                                        'variableId?': 'unknown',
                                        'comparisonOperator?': 'unknown',
                                        'value?': 'unknown',
                                      }),
                                    ).array(),
                                  }),
                                }),
                              }),
                            ).array(),
                            'options?': type({
                              'variableId?': 'string',
                              'isMultipleChoice?': 'boolean',
                              'buttonLabel?': 'string',
                              'dynamicVariableId?': 'string',
                              'isSearchable?': 'boolean',
                              'searchInputPlaceholder?': 'string',
                              'areInitialSearchButtonsVisible?': 'boolean',
                            }),
                          }),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'file input'",
                            'options?': type({
                              'variableId?': 'string',
                              'isRequired?': 'boolean',
                              'isMultipleAllowed?': 'boolean',
                              'labels?': type({
                                'placeholder?': 'string',
                                'button?': 'string',
                                'clear?': 'string',
                                'skip?': 'string',
                                'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                              }),
                              'allowedFileTypes?': type({
                                'isEnabled?': 'boolean',
                                'types?': 'string[]',
                              }),
                              'capture?': "'environment' | 'user'",
                              'sizeLimit?': 'number',
                              'visibility?': "'Auto' | 'Public' | 'Private'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: "'picture choice input'",
                          items: type(
                            type({
                              id: 'string',
                              'blockId?': 'string',
                              'outgoingEdgeId?': 'string',
                              'pictureSrc?': 'string',
                              'title?': 'string',
                              'description?': 'string',
                              'value?': 'string',
                              'displayCondition?': type({
                                'isEnabled?': 'boolean',
                                'condition?': type({
                                  'logicalOperator?': "'OR' | 'AND'",
                                  'comparisons?': type(
                                    type({
                                      'id?': 'unknown',
                                      'variableId?': 'unknown',
                                      'comparisonOperator?': 'unknown',
                                      'value?': 'unknown',
                                    }),
                                  ).array(),
                                }),
                              }),
                            }),
                          ).array(),
                          'options?': type({
                            'variableId?': 'string',
                            'isMultipleChoice?': 'boolean',
                            'isSearchable?': 'boolean',
                            'buttonLabel?': 'string',
                            'searchInputPlaceholder?': 'string',
                            'dynamicItems?': type({
                              'isEnabled?': 'boolean',
                              'titlesVariableId?': 'string',
                              'descriptionsVariableId?': 'string',
                              'pictureSrcsVariableId?': 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).and(
                    type({
                      'prefilledValue?': 'string',
                      'runtimeOptions?': type({
                        paymentIntentSecret: 'string',
                        amountLabel: 'string',
                        publicKey: 'string',
                      }),
                    }),
                  ),
                  'clientSideActions?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              type: "'scriptToExecute'",
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('string | number | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ).or(
                                            type({
                                              type: "'redirect'",
                                              redirect: type({
                                                'url?': 'string',
                                                'isNewTab?': 'boolean',
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            type: "'chatwoot'",
                                            chatwoot: type({
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('unknown | unknown | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                            }),
                                            'lastBubbleBlockId?': 'string',
                                            'expectsDedicatedReply?': 'boolean',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          type: "'googleAnalytics'",
                                          googleAnalytics: type({
                                            'trackingId?': 'string',
                                            'category?': 'string',
                                            'action?': 'string',
                                            'label?': 'string',
                                            'value?': 'unknown',
                                            'sendTo?': 'string',
                                          }),
                                          'lastBubbleBlockId?': 'string',
                                          'expectsDedicatedReply?': 'boolean',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        type: "'wait'",
                                        wait: type({ secondsToWaitFor: 'number' }),
                                        'lastBubbleBlockId?': 'string',
                                        'expectsDedicatedReply?': 'boolean',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      type: "'setVariable'",
                                      setVariable: type({
                                        scriptToExecute: type({
                                          content: 'string',
                                          'isUnsafe?': type('boolean').describe(
                                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                          ),
                                          'isCode?': 'boolean',
                                          args: type(
                                            type({
                                              id: 'string',
                                              'value?': type(
                                                type('unknown | unknown | boolean').or(
                                                  type('string | null').array(),
                                                ),
                                              ).or('null'),
                                            }),
                                          ).array(),
                                        }),
                                      }),
                                      'lastBubbleBlockId?': 'string',
                                      'expectsDedicatedReply?': 'boolean',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    type: "'streamOpenAiChatCompletion'",
                                    streamOpenAiChatCompletion: type({
                                      messages: type(
                                        type({
                                          'content?': 'string',
                                          'role?': "'system' | 'user' | 'assistant'",
                                        }),
                                      ).array(),
                                    }),
                                    'lastBubbleBlockId?': 'string',
                                    'expectsDedicatedReply?': 'boolean',
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'httpRequestToExecute'",
                                  httpRequestToExecute: type({
                                    url: 'string',
                                    'headers?': type({ '[string]': 'string' }),
                                    'body?': 'unknown',
                                    'method?':
                                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                  }),
                                  'lastBubbleBlockId?': 'string',
                                  'expectsDedicatedReply?': 'boolean',
                                }),
                              ),
                            ).or(
                              type({
                                type: "'startPropsToInject'",
                                startPropsToInject: type({
                                  'googleAnalyticsId?': 'string',
                                  'pixelIds?': 'string[]',
                                  'gtmId?': 'string',
                                  'customHeadCode?': 'string',
                                }),
                                'lastBubbleBlockId?': 'string',
                                'expectsDedicatedReply?': 'boolean',
                              }),
                            ),
                          ).or(
                            type({
                              type: "'pixel'",
                              pixel: type(
                                type(
                                  type({
                                    'pixelId?': 'string',
                                    'isInitSkip?': 'boolean',
                                    'params?': type(
                                      type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                    ).array(),
                                    'eventType?': 'unknown',
                                  }),
                                ).or(LeadSchema),
                              ).or(
                                type({
                                  'pixelId?': 'string',
                                  'isInitSkip?': 'boolean',
                                  'params?': type(
                                    type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                  ).array(),
                                  eventType: "'Custom'",
                                  'name?': 'string',
                                }),
                              ),
                              'lastBubbleBlockId?': 'string',
                              'expectsDedicatedReply?': 'boolean',
                            }),
                          ),
                        ).or(
                          type({
                            type: "'stream'",
                            stream: 'true',
                            'lastBubbleBlockId?': 'string',
                            'expectsDedicatedReply?': 'boolean',
                          }),
                        ),
                      ).or(
                        type({
                          type: "'codeToExecute'",
                          codeToExecute: type({
                            args: type({ '[string]': 'unknown' }),
                            content: 'string',
                          }),
                          'lastBubbleBlockId?': 'string',
                          'expectsDedicatedReply?': 'boolean',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'listenForWebhook'",
                        room: 'string',
                        token: 'string',
                        'lastBubbleBlockId?': 'string',
                        'expectsDedicatedReply?': 'boolean',
                      }),
                    ),
                  )
                    .array()
                    .describe('Actions to execute on the client side'),
                  'logs?': type(
                    type({
                      'status?': 'string',
                      description: 'string',
                      'details?': 'string',
                      'context?': 'string',
                    }),
                  )
                    .array()
                    .describe('Logs that were saved during the last execution'),
                  'dynamicTheme?': type({
                    'hostAvatarUrl?': 'string',
                    'guestAvatarUrl?': 'string',
                    'backgroundUrl?': 'string',
                  }).describe(
                    'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                  ),
                  'progress?': type('number').describe(
                    'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        sessionId: type('string').describe(
          'The session ID you got from the [startChat](./start-chat) response.',
        ),
      }),
    ),
    validator(
      'json',
      type({
        'message?': type(
          type(
            type(
              type({
                type: "'text'",
                text: 'string',
                'metadata?': type({ 'replyId?': 'string' }),
                'attachedFileUrls?': type('string[]').describe(
                  'Can only be provided if current input block is a text input block that allows attachments',
                ),
              }),
            ).or(
              type({ type: "'audio'", url: 'string' }).describe(
                'Can only be provided if current input block is a text input block that allows audio clips',
              ),
            ),
          ).or(type({ type: "'command'", command: 'string' })),
        ).or('null'),
        'textBubbleContentFormat?': "'richText' | 'markdown'",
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
                type({
                  'previewWebhookRoom?': type('string').describe(
                    'Webhook channel for a preview, independent of its session ID.',
                  ),
                  sessionId: type('string').describe('To save and use for /continueChat requests.'),
                  typebot: type({
                    id: 'string',
                    version: "'3' | '4' | '5' | '6' | '6.1'",
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    settings: type({
                      'general?': type({
                        'isBrandingEnabled?': 'boolean',
                        'isTypingEmulationEnabled?': 'boolean',
                        'isInputPrefillEnabled?': 'boolean',
                        'isHideQueryParamsEnabled?': 'boolean',
                        'isNewResultOnRefreshEnabled?': 'boolean',
                        'rememberUser?': type({
                          'isEnabled?': 'boolean',
                          'storage?': "'session' | 'local'",
                        }),
                        'systemMessages?': type({
                          'invalidMessage?': 'string',
                          'botClosed?': 'string',
                          'networkErrorTitle?': 'string',
                          'networkErrorMessage?': 'string',
                          'popupBlockedTitle?': 'string',
                          'popupBlockedDescription?': 'string',
                          'popupBlockedButtonLabel?': 'string',
                          'fileUploadError?': 'string',
                          'fileUploadSizeError?': 'string',
                          'whatsAppPictureChoiceSelectLabel?': 'string',
                        }),
                      }),
                      'typingEmulation?': type({
                        'enabled?': 'boolean',
                        'speed?': 'number',
                        'maxDelay?': 'number',
                        'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                        'isDisabledOnFirstMessage?': 'boolean',
                      }),
                    }),
                    'publishedAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                  'lastMessageNewFormat?': type('string').describe(
                    'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                  ),
                  messages: type(
                    type(type({ id: 'string' })).and(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  type: "'text'",
                                  content: type(
                                    type({ type: "'richText'", 'richText?': 'unknown' }),
                                  ).or(type({ type: "'markdown'", markdown: 'string' })),
                                }),
                              ).or(
                                type({
                                  type: "'image'",
                                  content: type({
                                    'url?': 'string',
                                    'clickLink?': type({ 'url?': 'string', 'alt?': 'string' }),
                                  }),
                                }),
                              ),
                            ).or(
                              type({
                                type: "'video'",
                                content: type({
                                  'url?': 'string',
                                  'id?': 'string',
                                  'type?': "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                  'height?': 'unknown',
                                  'aspectRatio?': 'string',
                                  'maxWidth?': 'string',
                                  'queryParamsStr?': 'string',
                                  'areControlsDisplayed?': 'boolean',
                                  'isAutoplayEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              type: "'audio'",
                              content: type({ 'url?': 'string', 'isAutoplayEnabled?': 'boolean' }),
                            }),
                          ),
                        ).or(
                          type({
                            type: "'embed'",
                            content: type({
                              'url?': 'string',
                              'height?': 'unknown',
                              'waitForEvent?': type({
                                'isEnabled?': 'boolean',
                                'name?': 'string',
                                'saveDataInVariableId?': 'string',
                              }),
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          type: "'custom-embed'",
                          content: type({
                            'url?': 'string',
                            'waitForEventFunction?': type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                            initFunction: type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).array(),
                  'input?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(type(TextInputSchema).or(ChoiceInputSchema)).or(
                                            EmailInputSchema,
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'number input'",
                                            'options?': type({
                                              'variableId?': 'string',
                                              'labels?': type({
                                                'placeholder?': 'string',
                                                'button?': 'string',
                                              }),
                                              'min?': 'unknown',
                                              'max?': 'unknown',
                                              'step?': 'unknown',
                                              'locale?':
                                                type('string').and(/^[a-z]{2}(-[A-Z]{2})?$/),
                                              'style?':
                                                "'decimal' | 'currency' | 'percent' | 'unit'",
                                              'currency?': 'string',
                                              'unit?': type.enumerated(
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
                                              ),
                                            }),
                                          }),
                                        ),
                                      ).or(UrlInputSchema),
                                    ).or(PhoneNumberInputSchema),
                                  ).or(DateInputSchema),
                                ).or(TimeInputSchema),
                              ).or(PaymentInputSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'rating input'",
                                'options?': type({
                                  'variableId?': 'string',
                                  'buttonType?': "'Icons' | 'Numbers'",
                                  'length?': 'number',
                                  'startsAt?': 'unknown',
                                  'labels?': type({
                                    'left?': 'string',
                                    'right?': 'string',
                                    'button?': 'string',
                                  }),
                                  'customIcon?': type({
                                    'isEnabled?': 'boolean',
                                    'svg?': 'string',
                                  }),
                                  'isOneClickSubmitEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(FileInputSchema),
                        ).or(PictureChoiceInputSchema),
                      ).or(CardsSchema),
                    ).or(
                      type(
                        type(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'choice input'",
                            items: type(
                              type({
                                id: 'string',
                                'blockId?': 'string',
                                'outgoingEdgeId?': 'string',
                                'content?': 'string',
                                'value?': 'string',
                                'displayCondition?': type({
                                  'isEnabled?': 'boolean',
                                  'condition?': type({
                                    'logicalOperator?': "'OR' | 'AND'",
                                    'comparisons?': type(
                                      type({
                                        'id?': 'unknown',
                                        'variableId?': 'unknown',
                                        'comparisonOperator?': 'unknown',
                                        'value?': 'unknown',
                                      }),
                                    ).array(),
                                  }),
                                }),
                              }),
                            ).array(),
                            'options?': type({
                              'variableId?': 'string',
                              'isMultipleChoice?': 'boolean',
                              'buttonLabel?': 'string',
                              'dynamicVariableId?': 'string',
                              'isSearchable?': 'boolean',
                              'searchInputPlaceholder?': 'string',
                              'areInitialSearchButtonsVisible?': 'boolean',
                            }),
                          }),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'file input'",
                            'options?': type({
                              'variableId?': 'string',
                              'isRequired?': 'boolean',
                              'isMultipleAllowed?': 'boolean',
                              'labels?': type({
                                'placeholder?': 'string',
                                'button?': 'string',
                                'clear?': 'string',
                                'skip?': 'string',
                                'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                              }),
                              'allowedFileTypes?': type({
                                'isEnabled?': 'boolean',
                                'types?': 'string[]',
                              }),
                              'capture?': "'environment' | 'user'",
                              'sizeLimit?': 'number',
                              'visibility?': "'Auto' | 'Public' | 'Private'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: "'picture choice input'",
                          items: type(
                            type({
                              id: 'string',
                              'blockId?': 'string',
                              'outgoingEdgeId?': 'string',
                              'pictureSrc?': 'string',
                              'title?': 'string',
                              'description?': 'string',
                              'value?': 'string',
                              'displayCondition?': type({
                                'isEnabled?': 'boolean',
                                'condition?': type({
                                  'logicalOperator?': "'OR' | 'AND'",
                                  'comparisons?': type(
                                    type({
                                      'id?': 'unknown',
                                      'variableId?': 'unknown',
                                      'comparisonOperator?': 'unknown',
                                      'value?': 'unknown',
                                    }),
                                  ).array(),
                                }),
                              }),
                            }),
                          ).array(),
                          'options?': type({
                            'variableId?': 'string',
                            'isMultipleChoice?': 'boolean',
                            'isSearchable?': 'boolean',
                            'buttonLabel?': 'string',
                            'searchInputPlaceholder?': 'string',
                            'dynamicItems?': type({
                              'isEnabled?': 'boolean',
                              'titlesVariableId?': 'string',
                              'descriptionsVariableId?': 'string',
                              'pictureSrcsVariableId?': 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).and(
                    type({
                      'prefilledValue?': 'string',
                      'runtimeOptions?': type({
                        paymentIntentSecret: 'string',
                        amountLabel: 'string',
                        publicKey: 'string',
                      }),
                    }),
                  ),
                  'clientSideActions?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              type: "'scriptToExecute'",
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('string | number | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ).or(
                                            type({
                                              type: "'redirect'",
                                              redirect: type({
                                                'url?': 'string',
                                                'isNewTab?': 'boolean',
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            type: "'chatwoot'",
                                            chatwoot: type({
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('unknown | unknown | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                            }),
                                            'lastBubbleBlockId?': 'string',
                                            'expectsDedicatedReply?': 'boolean',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          type: "'googleAnalytics'",
                                          googleAnalytics: type({
                                            'trackingId?': 'string',
                                            'category?': 'string',
                                            'action?': 'string',
                                            'label?': 'string',
                                            'value?': 'unknown',
                                            'sendTo?': 'string',
                                          }),
                                          'lastBubbleBlockId?': 'string',
                                          'expectsDedicatedReply?': 'boolean',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        type: "'wait'",
                                        wait: type({ secondsToWaitFor: 'number' }),
                                        'lastBubbleBlockId?': 'string',
                                        'expectsDedicatedReply?': 'boolean',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      type: "'setVariable'",
                                      setVariable: type({
                                        scriptToExecute: type({
                                          content: 'string',
                                          'isUnsafe?': type('boolean').describe(
                                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                          ),
                                          'isCode?': 'boolean',
                                          args: type(
                                            type({
                                              id: 'string',
                                              'value?': type(
                                                type('unknown | unknown | boolean').or(
                                                  type('string | null').array(),
                                                ),
                                              ).or('null'),
                                            }),
                                          ).array(),
                                        }),
                                      }),
                                      'lastBubbleBlockId?': 'string',
                                      'expectsDedicatedReply?': 'boolean',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    type: "'streamOpenAiChatCompletion'",
                                    streamOpenAiChatCompletion: type({
                                      messages: type(
                                        type({
                                          'content?': 'string',
                                          'role?': "'system' | 'user' | 'assistant'",
                                        }),
                                      ).array(),
                                    }),
                                    'lastBubbleBlockId?': 'string',
                                    'expectsDedicatedReply?': 'boolean',
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'httpRequestToExecute'",
                                  httpRequestToExecute: type({
                                    url: 'string',
                                    'headers?': type({ '[string]': 'string' }),
                                    'body?': 'unknown',
                                    'method?':
                                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                  }),
                                  'lastBubbleBlockId?': 'string',
                                  'expectsDedicatedReply?': 'boolean',
                                }),
                              ),
                            ).or(
                              type({
                                type: "'startPropsToInject'",
                                startPropsToInject: type({
                                  'googleAnalyticsId?': 'string',
                                  'pixelIds?': 'string[]',
                                  'gtmId?': 'string',
                                  'customHeadCode?': 'string',
                                }),
                                'lastBubbleBlockId?': 'string',
                                'expectsDedicatedReply?': 'boolean',
                              }),
                            ),
                          ).or(
                            type({
                              type: "'pixel'",
                              pixel: type(
                                type(
                                  type({
                                    'pixelId?': 'string',
                                    'isInitSkip?': 'boolean',
                                    'params?': type(
                                      type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                    ).array(),
                                    'eventType?': 'unknown',
                                  }),
                                ).or(LeadSchema),
                              ).or(
                                type({
                                  'pixelId?': 'string',
                                  'isInitSkip?': 'boolean',
                                  'params?': type(
                                    type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                  ).array(),
                                  eventType: "'Custom'",
                                  'name?': 'string',
                                }),
                              ),
                              'lastBubbleBlockId?': 'string',
                              'expectsDedicatedReply?': 'boolean',
                            }),
                          ),
                        ).or(
                          type({
                            type: "'stream'",
                            stream: 'true',
                            'lastBubbleBlockId?': 'string',
                            'expectsDedicatedReply?': 'boolean',
                          }),
                        ),
                      ).or(
                        type({
                          type: "'codeToExecute'",
                          codeToExecute: type({
                            args: type({ '[string]': 'unknown' }),
                            content: 'string',
                          }),
                          'lastBubbleBlockId?': 'string',
                          'expectsDedicatedReply?': 'boolean',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'listenForWebhook'",
                        room: 'string',
                        token: 'string',
                        'lastBubbleBlockId?': 'string',
                        'expectsDedicatedReply?': 'boolean',
                      }),
                    ),
                  )
                    .array()
                    .describe('Actions to execute on the client side'),
                  'logs?': type(
                    type({
                      'status?': 'string',
                      description: 'string',
                      'details?': 'string',
                      'context?': 'string',
                    }),
                  )
                    .array()
                    .describe('Logs that were saved during the last execution'),
                  'dynamicTheme?': type({
                    'hostAvatarUrl?': 'string',
                    'guestAvatarUrl?': 'string',
                    'backgroundUrl?': 'string',
                  }).describe(
                    'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                  ),
                  'progress?': type('number').describe(
                    'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    validator(
      'json',
      type({
        'sessionId?': type('string').describe(
          'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
        ),
        'startFrom?': type(type({ type: "'group'", groupId: 'string' })).or(
          type({ type: "'event'", eventId: 'string' }),
        ),
        'message?': type(
          type(
            type({
              type: "'text'",
              text: 'string',
              'metadata?': type({ 'replyId?': 'string' }),
              'attachedFileUrls?': type('string[]').describe(
                'Can only be provided if current input block is a text input block that allows attachments',
              ),
            }),
          ).or(
            type({ type: "'audio'", url: 'string' }).describe(
              'Can only be provided if current input block is a text input block that allows audio clips',
            ),
          ),
        )
          .or(type({ type: "'command'", command: 'string' }))
          .describe(
            "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
          ),
        'isStreamEnabled?': type('boolean').describe(
          'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
        ),
        'isOnlyRegistering?': type('boolean').describe(
          'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
        ),
        'prefilledVariables?': type({ '[string]': 'unknown' }).describe(
          '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
        ),
        'isProgressBarEnabled?': type('boolean').describe(
          'Override whether progress tracking is enabled for this preview session.',
        ),
        'textBubbleContentFormat?': "'richText' | 'markdown'",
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
                type({
                  'previewWebhookRoom?': type('string').describe(
                    'Webhook channel for a preview, independent of its session ID.',
                  ),
                  sessionId: type('string').describe('To save and use for /continueChat requests.'),
                  typebot: type({
                    id: 'string',
                    version: "'3' | '4' | '5' | '6' | '6.1'",
                    theme: type({
                      'general?': type({
                        'font?': type('string').or(
                          type(GoogleSchema).or(
                            type({
                              type: "'Custom'",
                              'family?': 'string',
                              'css?': 'string',
                              'url?': type('string').describe('Deprecated, use `css` instead'),
                            }),
                          ),
                        ),
                        'background?': type({
                          'type?': "'Color' | 'Image' | 'None'",
                          'content?': 'string',
                        }),
                        'progressBar?': type({
                          'isEnabled?': 'boolean',
                          'color?': 'string',
                          'backgroundColor?': 'string',
                          'placement?': "'Top' | 'Bottom'",
                          'thickness?': 'number',
                          'position?': "'fixed' | 'absolute'",
                        }),
                      }),
                      'chat?': type({
                        'container?': type({
                          'maxWidth?': 'string',
                          'maxHeight?': 'string',
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'hostAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'guestAvatar?': type({ 'isEnabled?': 'boolean', 'url?': 'string' }),
                        'hostBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'guestBubbles?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'buttons?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                        }),
                        'inputs?': type({
                          'backgroundColor?': 'string',
                          'color?': 'string',
                          'blur?': 'number',
                          'opacity?': 'number >= 0 & number <= 1',
                          'shadow?': "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
                          'border?': type({
                            'thickness?': 'number',
                            'color?': 'string',
                            'roundeness?': "'none' | 'medium' | 'large' | 'custom'",
                            'customRoundeness?': 'number',
                            'opacity?': 'number >= 0 & number <= 1',
                          }),
                          'placeholderColor?': 'string',
                        }),
                        'roundness?': type("'none' | 'medium' | 'large'").describe(
                          'Deprecated, use `container.border.roundeness` instead',
                        ),
                        'buttonsInput?': type({ 'layout?': "'wrap' | 'vertical'" }),
                      }),
                      'customCss?': 'string',
                    }),
                    settings: type({
                      'general?': type({
                        'isBrandingEnabled?': 'boolean',
                        'isTypingEmulationEnabled?': 'boolean',
                        'isInputPrefillEnabled?': 'boolean',
                        'isHideQueryParamsEnabled?': 'boolean',
                        'isNewResultOnRefreshEnabled?': 'boolean',
                        'rememberUser?': type({
                          'isEnabled?': 'boolean',
                          'storage?': "'session' | 'local'",
                        }),
                        'systemMessages?': type({
                          'invalidMessage?': 'string',
                          'botClosed?': 'string',
                          'networkErrorTitle?': 'string',
                          'networkErrorMessage?': 'string',
                          'popupBlockedTitle?': 'string',
                          'popupBlockedDescription?': 'string',
                          'popupBlockedButtonLabel?': 'string',
                          'fileUploadError?': 'string',
                          'fileUploadSizeError?': 'string',
                          'whatsAppPictureChoiceSelectLabel?': 'string',
                        }),
                      }),
                      'typingEmulation?': type({
                        'enabled?': 'boolean',
                        'speed?': 'number',
                        'maxDelay?': 'number',
                        'delayBetweenBubbles?': 'number >= 0 & number <= 5',
                        'isDisabledOnFirstMessage?': 'boolean',
                      }),
                    }),
                    'publishedAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                  'lastMessageNewFormat?': type('string').describe(
                    'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
                  ),
                  messages: type(
                    type(type({ id: 'string' })).and(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  type: "'text'",
                                  content: type(
                                    type({ type: "'richText'", 'richText?': 'unknown' }),
                                  ).or(type({ type: "'markdown'", markdown: 'string' })),
                                }),
                              ).or(
                                type({
                                  type: "'image'",
                                  content: type({
                                    'url?': 'string',
                                    'clickLink?': type({ 'url?': 'string', 'alt?': 'string' }),
                                  }),
                                }),
                              ),
                            ).or(
                              type({
                                type: "'video'",
                                content: type({
                                  'url?': 'string',
                                  'id?': 'string',
                                  'type?': "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
                                  'height?': 'unknown',
                                  'aspectRatio?': 'string',
                                  'maxWidth?': 'string',
                                  'queryParamsStr?': 'string',
                                  'areControlsDisplayed?': 'boolean',
                                  'isAutoplayEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              type: "'audio'",
                              content: type({ 'url?': 'string', 'isAutoplayEnabled?': 'boolean' }),
                            }),
                          ),
                        ).or(
                          type({
                            type: "'embed'",
                            content: type({
                              'url?': 'string',
                              'height?': 'unknown',
                              'waitForEvent?': type({
                                'isEnabled?': 'boolean',
                                'name?': 'string',
                                'saveDataInVariableId?': 'string',
                              }),
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          type: "'custom-embed'",
                          content: type({
                            'url?': 'string',
                            'waitForEventFunction?': type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                            initFunction: type({
                              args: type({ '[string]': 'unknown' }),
                              content: 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).array(),
                  'input?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(type(TextInputSchema).or(ChoiceInputSchema)).or(
                                            EmailInputSchema,
                                          ),
                                        ).or(
                                          type({
                                            id: 'string',
                                            'outgoingEdgeId?': 'string',
                                            type: "'number input'",
                                            'options?': type({
                                              'variableId?': 'string',
                                              'labels?': type({
                                                'placeholder?': 'string',
                                                'button?': 'string',
                                              }),
                                              'min?': 'unknown',
                                              'max?': 'unknown',
                                              'step?': 'unknown',
                                              'locale?':
                                                type('string').and(/^[a-z]{2}(-[A-Z]{2})?$/),
                                              'style?':
                                                "'decimal' | 'currency' | 'percent' | 'unit'",
                                              'currency?': 'string',
                                              'unit?': type.enumerated(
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
                                              ),
                                            }),
                                          }),
                                        ),
                                      ).or(UrlInputSchema),
                                    ).or(PhoneNumberInputSchema),
                                  ).or(DateInputSchema),
                                ).or(TimeInputSchema),
                              ).or(PaymentInputSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'rating input'",
                                'options?': type({
                                  'variableId?': 'string',
                                  'buttonType?': "'Icons' | 'Numbers'",
                                  'length?': 'number',
                                  'startsAt?': 'unknown',
                                  'labels?': type({
                                    'left?': 'string',
                                    'right?': 'string',
                                    'button?': 'string',
                                  }),
                                  'customIcon?': type({
                                    'isEnabled?': 'boolean',
                                    'svg?': 'string',
                                  }),
                                  'isOneClickSubmitEnabled?': 'boolean',
                                }),
                              }),
                            ),
                          ).or(FileInputSchema),
                        ).or(PictureChoiceInputSchema),
                      ).or(CardsSchema),
                    ).or(
                      type(
                        type(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'choice input'",
                            items: type(
                              type({
                                id: 'string',
                                'blockId?': 'string',
                                'outgoingEdgeId?': 'string',
                                'content?': 'string',
                                'value?': 'string',
                                'displayCondition?': type({
                                  'isEnabled?': 'boolean',
                                  'condition?': type({
                                    'logicalOperator?': "'OR' | 'AND'",
                                    'comparisons?': type(
                                      type({
                                        'id?': 'unknown',
                                        'variableId?': 'unknown',
                                        'comparisonOperator?': 'unknown',
                                        'value?': 'unknown',
                                      }),
                                    ).array(),
                                  }),
                                }),
                              }),
                            ).array(),
                            'options?': type({
                              'variableId?': 'string',
                              'isMultipleChoice?': 'boolean',
                              'buttonLabel?': 'string',
                              'dynamicVariableId?': 'string',
                              'isSearchable?': 'boolean',
                              'searchInputPlaceholder?': 'string',
                              'areInitialSearchButtonsVisible?': 'boolean',
                            }),
                          }),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'file input'",
                            'options?': type({
                              'variableId?': 'string',
                              'isRequired?': 'boolean',
                              'isMultipleAllowed?': 'boolean',
                              'labels?': type({
                                'placeholder?': 'string',
                                'button?': 'string',
                                'clear?': 'string',
                                'skip?': 'string',
                                'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                              }),
                              'allowedFileTypes?': type({
                                'isEnabled?': 'boolean',
                                'types?': 'string[]',
                              }),
                              'capture?': "'environment' | 'user'",
                              'sizeLimit?': 'number',
                              'visibility?': "'Auto' | 'Public' | 'Private'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          id: 'string',
                          'outgoingEdgeId?': 'string',
                          type: "'picture choice input'",
                          items: type(
                            type({
                              id: 'string',
                              'blockId?': 'string',
                              'outgoingEdgeId?': 'string',
                              'pictureSrc?': 'string',
                              'title?': 'string',
                              'description?': 'string',
                              'value?': 'string',
                              'displayCondition?': type({
                                'isEnabled?': 'boolean',
                                'condition?': type({
                                  'logicalOperator?': "'OR' | 'AND'",
                                  'comparisons?': type(
                                    type({
                                      'id?': 'unknown',
                                      'variableId?': 'unknown',
                                      'comparisonOperator?': 'unknown',
                                      'value?': 'unknown',
                                    }),
                                  ).array(),
                                }),
                              }),
                            }),
                          ).array(),
                          'options?': type({
                            'variableId?': 'string',
                            'isMultipleChoice?': 'boolean',
                            'isSearchable?': 'boolean',
                            'buttonLabel?': 'string',
                            'searchInputPlaceholder?': 'string',
                            'dynamicItems?': type({
                              'isEnabled?': 'boolean',
                              'titlesVariableId?': 'string',
                              'descriptionsVariableId?': 'string',
                              'pictureSrcsVariableId?': 'string',
                            }),
                          }),
                        }),
                      ),
                    ),
                  ).and(
                    type({
                      'prefilledValue?': 'string',
                      'runtimeOptions?': type({
                        paymentIntentSecret: 'string',
                        amountLabel: 'string',
                        publicKey: 'string',
                      }),
                    }),
                  ),
                  'clientSideActions?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              type: "'scriptToExecute'",
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('string | number | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ).or(
                                            type({
                                              type: "'redirect'",
                                              redirect: type({
                                                'url?': 'string',
                                                'isNewTab?': 'boolean',
                                              }),
                                              'lastBubbleBlockId?': 'string',
                                              'expectsDedicatedReply?': 'boolean',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            type: "'chatwoot'",
                                            chatwoot: type({
                                              scriptToExecute: type({
                                                content: 'string',
                                                'isUnsafe?': type('boolean').describe(
                                                  'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                                ),
                                                'isCode?': 'boolean',
                                                args: type(
                                                  type({
                                                    id: 'string',
                                                    'value?': type(
                                                      type('unknown | unknown | boolean').or(
                                                        type('string | null').array(),
                                                      ),
                                                    ).or('null'),
                                                  }),
                                                ).array(),
                                              }),
                                            }),
                                            'lastBubbleBlockId?': 'string',
                                            'expectsDedicatedReply?': 'boolean',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          type: "'googleAnalytics'",
                                          googleAnalytics: type({
                                            'trackingId?': 'string',
                                            'category?': 'string',
                                            'action?': 'string',
                                            'label?': 'string',
                                            'value?': 'unknown',
                                            'sendTo?': 'string',
                                          }),
                                          'lastBubbleBlockId?': 'string',
                                          'expectsDedicatedReply?': 'boolean',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        type: "'wait'",
                                        wait: type({ secondsToWaitFor: 'number' }),
                                        'lastBubbleBlockId?': 'string',
                                        'expectsDedicatedReply?': 'boolean',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      type: "'setVariable'",
                                      setVariable: type({
                                        scriptToExecute: type({
                                          content: 'string',
                                          'isUnsafe?': type('boolean').describe(
                                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                                          ),
                                          'isCode?': 'boolean',
                                          args: type(
                                            type({
                                              id: 'string',
                                              'value?': type(
                                                type('unknown | unknown | boolean').or(
                                                  type('string | null').array(),
                                                ),
                                              ).or('null'),
                                            }),
                                          ).array(),
                                        }),
                                      }),
                                      'lastBubbleBlockId?': 'string',
                                      'expectsDedicatedReply?': 'boolean',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    type: "'streamOpenAiChatCompletion'",
                                    streamOpenAiChatCompletion: type({
                                      messages: type(
                                        type({
                                          'content?': 'string',
                                          'role?': "'system' | 'user' | 'assistant'",
                                        }),
                                      ).array(),
                                    }),
                                    'lastBubbleBlockId?': 'string',
                                    'expectsDedicatedReply?': 'boolean',
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'httpRequestToExecute'",
                                  httpRequestToExecute: type({
                                    url: 'string',
                                    'headers?': type({ '[string]': 'string' }),
                                    'body?': 'unknown',
                                    'method?':
                                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                                  }),
                                  'lastBubbleBlockId?': 'string',
                                  'expectsDedicatedReply?': 'boolean',
                                }),
                              ),
                            ).or(
                              type({
                                type: "'startPropsToInject'",
                                startPropsToInject: type({
                                  'googleAnalyticsId?': 'string',
                                  'pixelIds?': 'string[]',
                                  'gtmId?': 'string',
                                  'customHeadCode?': 'string',
                                }),
                                'lastBubbleBlockId?': 'string',
                                'expectsDedicatedReply?': 'boolean',
                              }),
                            ),
                          ).or(
                            type({
                              type: "'pixel'",
                              pixel: type(
                                type(
                                  type({
                                    'pixelId?': 'string',
                                    'isInitSkip?': 'boolean',
                                    'params?': type(
                                      type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                    ).array(),
                                    'eventType?': 'unknown',
                                  }),
                                ).or(LeadSchema),
                              ).or(
                                type({
                                  'pixelId?': 'string',
                                  'isInitSkip?': 'boolean',
                                  'params?': type(
                                    type({ id: 'string', 'key?': 'string', 'value?': 'unknown' }),
                                  ).array(),
                                  eventType: "'Custom'",
                                  'name?': 'string',
                                }),
                              ),
                              'lastBubbleBlockId?': 'string',
                              'expectsDedicatedReply?': 'boolean',
                            }),
                          ),
                        ).or(
                          type({
                            type: "'stream'",
                            stream: 'true',
                            'lastBubbleBlockId?': 'string',
                            'expectsDedicatedReply?': 'boolean',
                          }),
                        ),
                      ).or(
                        type({
                          type: "'codeToExecute'",
                          codeToExecute: type({
                            args: type({ '[string]': 'unknown' }),
                            content: 'string',
                          }),
                          'lastBubbleBlockId?': 'string',
                          'expectsDedicatedReply?': 'boolean',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'listenForWebhook'",
                        room: 'string',
                        token: 'string',
                        'lastBubbleBlockId?': 'string',
                        'expectsDedicatedReply?': 'boolean',
                      }),
                    ),
                  )
                    .array()
                    .describe('Actions to execute on the client side'),
                  'logs?': type(
                    type({
                      'status?': 'string',
                      description: 'string',
                      'details?': 'string',
                      'context?': 'string',
                    }),
                  )
                    .array()
                    .describe('Logs that were saved during the last execution'),
                  'dynamicTheme?': type({
                    'hostAvatarUrl?': 'string',
                    'guestAvatarUrl?': 'string',
                    'backgroundUrl?': 'string',
                  }).describe(
                    'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
                  ),
                  'progress?': type('number').describe(
                    'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', type({ templateSlug: 'string' })),
    validator(
      'json',
      type({
        'sessionId?': type('string').describe(
          'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
        ),
        'startFrom?': type(type({ type: "'group'", groupId: 'string' })).or(
          type({ type: "'event'", eventId: 'string' }),
        ),
        'message?': type(
          type(
            type({
              type: "'text'",
              text: 'string',
              'metadata?': type({ 'replyId?': 'string' }),
              'attachedFileUrls?': type('string[]').describe(
                'Can only be provided if current input block is a text input block that allows attachments',
              ),
            }),
          ).or(
            type({ type: "'audio'", url: 'string' }).describe(
              'Can only be provided if current input block is a text input block that allows audio clips',
            ),
          ),
        )
          .or(type({ type: "'command'", command: 'string' }))
          .describe(
            "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
          ),
        'isStreamEnabled?': type('boolean').describe(
          'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
        ),
        'isOnlyRegistering?': type('boolean').describe(
          'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
        ),
        'prefilledVariables?': type({ '[string]': 'unknown' }).describe(
          '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
        ),
        'textBubbleContentFormat?': "'richText' | 'markdown'",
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
                type({
                  totalChatsUsed: 'number',
                  resetsAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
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
                type({
                  invoices: type(
                    type({
                      id: 'string',
                      url: 'string',
                      amount: 'number',
                      currency: 'string',
                      date: 'number | null',
                    }),
                  ).array(),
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
                type(
                  type({
                    defined: 'true',
                    code: "'BAD_REQUEST'",
                    status: '400',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'UNAUTHORIZED'",
                    status: '401',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'FORBIDDEN'",
                    status: '403',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'NOT_FOUND'",
                    status: '404',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    defined: 'true',
                    code: "'INTERNAL_SERVER_ERROR'",
                    status: '500',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ).or(
                  type({
                    defined: 'false',
                    code: 'string',
                    status: 'number',
                    message: 'string',
                    'data?': 'unknown',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
