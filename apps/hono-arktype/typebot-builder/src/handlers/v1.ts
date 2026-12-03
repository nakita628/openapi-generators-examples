import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  EmailSchema,
  PixelSchema,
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
  GoogleSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/typebots/:typebotId/linkedTypebots',
    sValidator('param', type({ typebotId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    sValidator('param', type({ typebotId: 'string' })),
    sValidator(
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
    sValidator('param', type({ typebotId: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/v1/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces',
    sValidator('json', type({ 'icon?': 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
      }),
    ),
    sValidator('json', type({ 'name?': 'string', 'icon?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ typebotId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    sValidator('param', type({ typebotId: 'string', blockId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    sValidator('param', type({ typebotId: 'string', blockId: 'string' })),
    sValidator('json', type({ url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    sValidator('param', type({ typebotId: 'string', blockId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/v1/themeTemplates', sValidator('query', type({ workspaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator('param', type({ themeTemplateId: 'string' })),
    sValidator(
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
    sValidator('param', type({ themeTemplateId: 'string' })),
    sValidator('json', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    sValidator('param', type({ typebotId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/custom-domains', sValidator('query', type({ workspaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/custom-domains',
    sValidator('json', type({ workspaceId: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    sValidator('query', type({ 'hub.challenge': 'string', 'hub.verify_token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    sValidator('header', type({ 'x-hub-signature-256?': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    sValidator('param', type({ typebotId: 'string' })),
    sValidator(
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
    sValidator('param', type({ folderId: 'string' })),
    sValidator('query', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', type({ folderId: 'string' })),
    sValidator('json', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', type({ folderId: 'string' })),
    sValidator(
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
    sValidator('query', type({ workspaceId: 'string', 'parentFolderId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator(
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
    sValidator(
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
  .get('/v1/users/me/api-tokens', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/me/api-tokens', sValidator('json', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    sValidator('param', type({ tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe(
          'The session ID you got from the [startChat](./start-chat) response.',
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        typebotId: type('string').describe(
          "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        ),
      }),
    ),
    sValidator(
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
    sValidator('param', type({ templateSlug: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      type({
        workspaceId: type('string').describe(
          '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
