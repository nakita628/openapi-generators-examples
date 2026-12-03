import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ typebotId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    sValidator('param', v.object({ typebotId: v.string() })),
    sValidator(
      'query',
      v.object({
        timeFilter: v.optional(
          v.picklist([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]),
          'last7Days',
        ),
        timeZone: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/stats',
    sValidator('param', v.object({ typebotId: v.string() })),
    sValidator(
      'query',
      v.object({
        timeFilter: v.optional(
          v.picklist([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]),
          'last7Days',
        ),
        timeZone: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId/spaces/:spaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
        spaceId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.union([
            v.pipe(
              v.any(),
              v.check((input) => typeof input !== 'string' || input.length >= 1),
            ),
            v.null(),
          ]),
          icon: v.union([v.union([v.union([v.string(), v.string()]), v.null()]), v.null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces',
    sValidator('json', v.object({ icon: v.optional(v.string()), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ name: v.string(), icon: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/invitations',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots',
    sValidator(
      'query',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
        folderId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots',
    sValidator(
      'json',
      v.object({
        workspaceId: v.string(),
        typebot: v.partial(
          v.object({
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            selectedThemeTemplateId: v.union([v.string(), v.null()]),
            groups: v.array(
              v.object({
                id: v.string(),
                title: v.string(),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                blocks: v.array(
                  v.union([
                    StartSchema,
                    v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                    v.union([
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
                    v.union([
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
                    v.union([
                      ChatwootSchema,
                      GoogleAnalyticsSchema,
                      OpenaiSchema,
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.pipe(
                          v.literal('Webhook'),
                          v.description('Legacy name for HTTP Request block'),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(
                                v.partial(
                                  v.object({ id: v.any(), variableId: v.any(), value: v.any() }),
                                ),
                              ),
                              responseVariableMapping: v.array(
                                v.partial(
                                  v.object({ id: v.any(), variableId: v.any(), bodyPath: v.any() }),
                                ),
                              ),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  queryParams: v.array(v.any()),
                                  headers: v.array(v.any()),
                                  method: v.picklist([
                                    'POST',
                                    'GET',
                                    'PUT',
                                    'DELETE',
                                    'PATCH',
                                    'HEAD',
                                    'CONNECT',
                                    'OPTIONS',
                                    'TRACE',
                                  ]),
                                  url: v.string(),
                                  body: v.string(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    v.union([
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('openai'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                baseUrl: v.string(),
                                apiVersion: v.string(),
                                credentialsId: v.string(),
                                action: v.custom<unknown>(
                                  (input) => !v.safeParse(v.any(), input).success,
                                ),
                              }),
                            ),
                            v.object({
                              baseUrl: v.optional(v.string()),
                              apiVersion: v.optional(v.string()),
                              credentialsId: v.optional(v.string()),
                              action: v.literal('Create chat completion'),
                              model: v.optional(v.string()),
                              messages: v.optional(v.array(v.any())),
                              tools: v.optional(v.array(v.any())),
                              temperature: v.optional(v.union([v.any(), v.any()])),
                              responseMapping: v.optional(v.array(v.any())),
                            }),
                            AskAssistantSchema,
                            AskModelSchema,
                            GenerateVariablesSchema,
                            v.object({
                              baseUrl: v.optional(v.string()),
                              apiVersion: v.optional(v.string()),
                              credentialsId: v.optional(v.string()),
                              action: v.literal('Create speech'),
                              model: v.optional(v.string()),
                              input: v.optional(v.string()),
                              instructions: v.optional(v.string()),
                              voice: v.optional(
                                v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
                              ),
                              saveUrlInVariableId: v.optional(v.string()),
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
            events: v.tuple([
              v.object({
                id: v.string(),
                outgoingEdgeId: v.optional(v.string()),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                type: v.literal('start'),
              }),
            ]),
            theme: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    font: v.union([
                      v.string(),
                      v.union([
                        GoogleSchema,
                        v.object({
                          type: v.literal('Custom'),
                          family: v.optional(v.string()),
                          css: v.optional(v.string()),
                          url: v.optional(
                            v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                          ),
                        }),
                      ]),
                    ]),
                    background: v.partial(
                      v.object({
                        type: v.picklist(['Color', 'Image', 'None']),
                        content: v.string(),
                      }),
                    ),
                    progressBar: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        color: v.string(),
                        backgroundColor: v.string(),
                        placement: v.picklist(['Top', 'Bottom']),
                        thickness: v.number(),
                        position: v.picklist(['fixed', 'absolute']),
                      }),
                    ),
                  }),
                ),
                chat: v.partial(
                  v.object({
                    container: v.partial(
                      v.object({
                        maxWidth: v.string(),
                        maxHeight: v.string(),
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    hostBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    buttons: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    inputs: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                        placeholderColor: v.string(),
                      }),
                    ),
                    roundness: v.pipe(
                      v.picklist(['none', 'medium', 'large']),
                      v.description('Deprecated, use `container.border.roundeness` instead'),
                    ),
                    buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                  }),
                ),
                customCss: v.string(),
              }),
            ),
            settings: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    isBrandingEnabled: v.boolean(),
                    isTypingEmulationEnabled: v.boolean(),
                    isInputPrefillEnabled: v.boolean(),
                    isHideQueryParamsEnabled: v.boolean(),
                    isNewResultOnRefreshEnabled: v.boolean(),
                    rememberUser: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        storage: v.picklist(['session', 'local']),
                      }),
                    ),
                    systemMessages: v.partial(
                      v.object({
                        invalidMessage: v.string(),
                        botClosed: v.string(),
                        networkErrorTitle: v.string(),
                        networkErrorMessage: v.string(),
                        popupBlockedTitle: v.string(),
                        popupBlockedDescription: v.string(),
                        popupBlockedButtonLabel: v.string(),
                        fileUploadError: v.string(),
                        fileUploadSizeError: v.string(),
                        whatsAppPictureChoiceSelectLabel: v.string(),
                      }),
                    ),
                  }),
                ),
                typingEmulation: v.partial(
                  v.object({
                    enabled: v.boolean(),
                    speed: v.number(),
                    maxDelay: v.number(),
                    delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                    isDisabledOnFirstMessage: v.boolean(),
                  }),
                ),
                metadata: v.partial(
                  v.object({
                    title: v.string(),
                    description: v.string(),
                    imageUrl: v.string(),
                    favIconUrl: v.string(),
                    customHeadCode: v.string(),
                    googleTagManagerId: v.string(),
                    allowIndexing: v.boolean(),
                  }),
                ),
                whatsApp: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    startCondition: v.object({
                      logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                      comparisons: v.array(
                        v.object({
                          id: v.string(),
                          comparisonOperator: v.optional(
                            v.picklist([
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
                            ]),
                          ),
                          value: v.optional(v.string()),
                        }),
                      ),
                    }),
                    sessionExpiryTimeout: v.pipe(
                      v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                      v.description('Expiration delay in hours after latest interaction'),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                    isWebhookForwardingEnabled: v.boolean(),
                    webhookForwardingEventTypes: v.array(
                      v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                    ),
                  }),
                ),
                publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
              }),
            ),
            folderId: v.union([v.string(), v.null()]),
            variables: v.array(
              v.object({
                id: v.string(),
                name: v.string(),
                isSessionVariable: v.optional(v.boolean()),
                value: v.optional(
                  v.union([
                    v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                    v.null(),
                  ]),
                ),
              }),
            ),
            edges: v.array(
              v.object({
                id: v.string(),
                from: v.union([
                  v.object({
                    blockId: v.string(),
                    itemId: v.optional(v.string()),
                    pathId: v.optional(v.string()),
                  }),
                  v.object({ eventId: v.string() }),
                ]),
                to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
              }),
            ),
            resultsTablePreferences: v.union([
              v.object({
                columnsOrder: v.array(v.string()),
                columnsVisibility: v.record(v.string(), v.boolean()),
                columnsWidth: v.record(v.string(), v.number()),
              }),
              v.null(),
            ]),
            publicId: v.union([v.string(), v.null()]),
            customDomain: v.union([v.string(), v.null()]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        migrateToLatestVersion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If enabled, the typebot will be converted to the latest schema version'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        typebot: v.union([
          v.partial(
            v.object({
              version: v.picklist(['6', '6.1']),
              name: v.string(),
              icon: v.union([v.string(), v.null()]),
              selectedThemeTemplateId: v.union([v.string(), v.null()]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  input: v.any(),
                                  instructions: v.any(),
                                  voice: v.any(),
                                  saveUrlInVariableId: v.any(),
                                }),
                              ),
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
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                              ]),
                            ),
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              folderId: v.union([v.string(), v.null()]),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              resultsTablePreferences: v.union([
                v.object({
                  columnsOrder: v.array(v.string()),
                  columnsVisibility: v.record(v.string(), v.boolean()),
                  columnsWidth: v.record(v.string(), v.number()),
                }),
                v.null(),
              ]),
              publicId: v.union([v.string(), v.null()]),
              customDomain: v.union([v.string(), v.null()]),
              isClosed: v.boolean(),
              whatsAppCredentialsId: v.union([v.string(), v.null()]),
              riskLevel: v.union([v.number(), v.null()]),
              events: v.tuple([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  type: v.literal('start'),
                }),
              ]),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              spaceId: v.union([v.string(), v.null()]),
            }),
          ),
          v.partial(
            v.object({
              version: v.picklist(['3', '4', '5']),
              name: v.string(),
              icon: v.union([v.string(), v.null()]),
              selectedThemeTemplateId: v.union([v.string(), v.null()]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                buttonLabel: v.string(),
                                dynamicVariableId: v.string(),
                                isSearchable: v.boolean(),
                                searchInputPlaceholder: v.string(),
                                areInitialSearchButtonsVisible: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isRequired: v.boolean(),
                                isMultipleAllowed: v.boolean(),
                                labels: v.partial(
                                  v.object({
                                    placeholder: v.any(),
                                    button: v.any(),
                                    clear: v.any(),
                                    skip: v.any(),
                                    success: v.any(),
                                  }),
                                ),
                                allowedFileTypes: v.partial(
                                  v.object({ isEnabled: v.any(), types: v.any() }),
                                ),
                                capture: v.picklist(['environment', 'user']),
                                sizeLimit: v.number(),
                                visibility: v.picklist(['Auto', 'Public', 'Private']),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                pictureSrc: v.any(),
                                title: v.any(),
                                description: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                isSearchable: v.boolean(),
                                buttonLabel: v.string(),
                                searchInputPlaceholder: v.string(),
                                dynamicItems: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    titlesVariableId: v.any(),
                                    descriptionsVariableId: v.any(),
                                    pictureSrcsVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                          ]),
                          options: v.optional(
                            v.partial(
                              v.object({
                                aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                  cellsToExtract: v.any(),
                                  totalRowsToExtract: v.any(),
                                }),
                              ),
                              InsertARowSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  cellsToUpsert: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                              ]),
                            ),
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              folderId: v.union([v.string(), v.null()]),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              resultsTablePreferences: v.union([
                v.object({
                  columnsOrder: v.array(v.string()),
                  columnsVisibility: v.record(v.string(), v.boolean()),
                  columnsWidth: v.record(v.string(), v.number()),
                }),
                v.null(),
              ]),
              publicId: v.union([v.string(), v.null()]),
              customDomain: v.union([v.string(), v.null()]),
              isClosed: v.boolean(),
              whatsAppCredentialsId: v.union([v.string(), v.null()]),
              riskLevel: v.union([v.number(), v.null()]),
              events: v.null(),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              spaceId: v.union([v.string(), v.null()]),
            }),
          ),
        ]),
        overwrite: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/publish',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/unpublish',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/publishedTypebot',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        migrateToLatestVersion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If enabled, the typebot will be converted to the latest schema version'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/import',
    sValidator(
      'json',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
        typebot: v.optional(
          v.union([
            v.object({
              version: v.picklist(['6', '6.1']),
              name: v.string(),
              events: v.tuple([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  type: v.literal('start'),
                }),
              ]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  input: v.any(),
                                  instructions: v.any(),
                                  voice: v.any(),
                                  saveUrlInVariableId: v.any(),
                                }),
                              ),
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
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                              ]),
                            ),
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              icon: v.union([v.string(), v.null()]),
              folderId: v.union([v.string(), v.null()]),
              resultsTablePreferences: v.optional(
                v.union([
                  v.object({
                    columnsOrder: v.array(v.string()),
                    columnsVisibility: v.record(v.string(), v.boolean()),
                    columnsWidth: v.record(v.string(), v.number()),
                  }),
                  v.null(),
                ]),
              ),
              selectedThemeTemplateId: v.optional(v.union([v.string(), v.null()])),
              workspaceId: v.optional(v.string()),
              id: v.optional(v.string()),
            }),
            v.object({
              version: v.picklist(['3', '4', '5']),
              name: v.string(),
              events: v.null(),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                buttonLabel: v.string(),
                                dynamicVariableId: v.string(),
                                isSearchable: v.boolean(),
                                searchInputPlaceholder: v.string(),
                                areInitialSearchButtonsVisible: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isRequired: v.boolean(),
                                isMultipleAllowed: v.boolean(),
                                labels: v.partial(
                                  v.object({
                                    placeholder: v.any(),
                                    button: v.any(),
                                    clear: v.any(),
                                    skip: v.any(),
                                    success: v.any(),
                                  }),
                                ),
                                allowedFileTypes: v.partial(
                                  v.object({ isEnabled: v.any(), types: v.any() }),
                                ),
                                capture: v.picklist(['environment', 'user']),
                                sizeLimit: v.number(),
                                visibility: v.picklist(['Auto', 'Public', 'Private']),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                pictureSrc: v.any(),
                                title: v.any(),
                                description: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                isSearchable: v.boolean(),
                                buttonLabel: v.string(),
                                searchInputPlaceholder: v.string(),
                                dynamicItems: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    titlesVariableId: v.any(),
                                    descriptionsVariableId: v.any(),
                                    pictureSrcsVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                          ]),
                          options: v.optional(
                            v.partial(
                              v.object({
                                aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                  cellsToExtract: v.any(),
                                  totalRowsToExtract: v.any(),
                                }),
                              ),
                              InsertARowSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  cellsToUpsert: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                              ]),
                            ),
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              icon: v.union([v.string(), v.null()]),
              folderId: v.union([v.string(), v.null()]),
              resultsTablePreferences: v.optional(
                v.union([
                  v.object({
                    columnsOrder: v.array(v.string()),
                    columnsVisibility: v.record(v.string(), v.boolean()),
                    columnsWidth: v.record(v.string(), v.number()),
                  }),
                  v.null(),
                ]),
              ),
              selectedThemeTemplateId: v.optional(v.union([v.string(), v.null()])),
              workspaceId: v.optional(v.string()),
              id: v.optional(v.string()),
            }),
          ]),
        ),
        templateSlug: v.optional(v.string()),
        folderId: v.optional(v.union([v.string(), v.null()])),
        fromTemplate: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks',
    sValidator('param', v.object({ typebotId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    sValidator('param', v.object({ typebotId: v.string(), blockId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    sValidator('param', v.object({ typebotId: v.string(), blockId: v.string() })),
    sValidator('json', v.object({ url: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    sValidator('param', v.object({ typebotId: v.string(), blockId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeFilter: v.optional(
          v.picklist([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]),
          'last7Days',
        ),
        timeZone: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          resultIds: v.pipe(
            v.string(),
            v.description(
              'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.pipe(
          v.string(),
          v.description(
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/transcript',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.pipe(
          v.string(),
          v.description(
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/logs',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/themeTemplates', sValidator('query', v.object({ workspaceId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator('param', v.object({ themeTemplateId: v.string() })),
    sValidator(
      'json',
      v.object({
        workspaceId: v.string(),
        name: v.string(),
        theme: v.partial(
          v.object({
            general: v.partial(
              v.object({
                font: v.union([
                  v.string(),
                  v.union([
                    GoogleSchema,
                    v.object({
                      type: v.literal('Custom'),
                      family: v.optional(v.string()),
                      css: v.optional(v.string()),
                      url: v.optional(
                        v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                      ),
                    }),
                  ]),
                ]),
                background: v.partial(
                  v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                ),
                progressBar: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    color: v.string(),
                    backgroundColor: v.string(),
                    placement: v.picklist(['Top', 'Bottom']),
                    thickness: v.number(),
                    position: v.picklist(['fixed', 'absolute']),
                  }),
                ),
              }),
            ),
            chat: v.partial(
              v.object({
                container: v.partial(
                  v.object({
                    maxWidth: v.string(),
                    maxHeight: v.string(),
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                hostBubbles: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                guestBubbles: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                buttons: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                inputs: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                    placeholderColor: v.string(),
                  }),
                ),
                roundness: v.pipe(
                  v.picklist(['none', 'medium', 'large']),
                  v.description('Deprecated, use `container.border.roundeness` instead'),
                ),
                buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
              }),
            ),
            customCss: v.string(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator('param', v.object({ themeTemplateId: v.string() })),
    sValidator('json', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    sValidator('param', v.object({ typebotId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/custom-domains', sValidator('query', v.object({ workspaceId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/custom-domains',
    sValidator('json', v.object({ workspaceId: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    sValidator('query', v.object({ 'hub.challenge': v.string(), 'hub.verify_token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    sValidator('header', v.partial(v.object({ 'x-hub-signature-256': v.string() }))),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    sValidator('param', v.object({ typebotId: v.string() })),
    sValidator(
      'json',
      v.object({
        to: v.pipe(v.string(), v.minCodePoints(1)),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator('param', v.object({ folderId: v.string() })),
    sValidator('query', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', v.object({ folderId: v.string() })),
    sValidator('json', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', v.object({ folderId: v.string() })),
    sValidator(
      'json',
      v.object({
        workspaceId: v.string(),
        folder: v.partial(
          v.object({ name: v.string(), parentFolderId: v.union([v.string(), v.null()]) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders',
    sValidator(
      'query',
      v.object({ workspaceId: v.string(), parentFolderId: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator(
      'json',
      v.object({
        id: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-z]+$/))),
        folderName: v.optional(v.string()),
        workspaceId: v.string(),
        parentFolderId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/me',
    sValidator(
      'json',
      v.object({
        updates: v.partial(
          v.object({
            onboardingCategories: v.array(v.string()),
            displayedInAppNotifications: v.union([v.record(v.string(), v.boolean()), v.null()]),
            groupTitlesAutoGeneration: v.union([
              v.partial(
                v.object({
                  isEnabled: v.boolean(),
                  provider: v.string(),
                  credentialsId: v.string(),
                  model: v.string(),
                  prompt: v.string(),
                }),
              ),
              v.null(),
            ]),
            name: v.union([v.string(), v.null()]),
            image: v.union([v.string(), v.null()]),
            company: v.union([v.string(), v.null()]),
            graphNavigation: v.union([v.picklist(['MOUSE', 'TRACKPAD']), v.null()]),
            preferredAppAppearance: v.union([v.string(), v.null()]),
            preferredLanguage: v.union([v.string(), v.null()]),
            referral: v.union([v.string(), v.null()]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me/api-tokens', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/me/api-tokens', sValidator('json', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    sValidator(
      'param',
      v.object({
        sessionId: v.pipe(
          v.string(),
          v.description('The session ID you got from the [startChat](./start-chat) response.'),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        message: v.optional(
          v.union([
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.null(),
          ]),
        ),
        textBubbleContentFormat: v.optional(v.picklist(['richText', 'markdown']), 'richText'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/preview/startChat',
    sValidator(
      'param',
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            ),
          ),
        ),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
        message: v.optional(
          v.pipe(
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.description(
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            ),
          ),
        ),
        isStreamEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          ),
        ),
        isOnlyRegistering: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          ),
        ),
        prefilledVariables: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            ),
          ),
        ),
        isProgressBarEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Override whether progress tracking is enabled for this preview session.',
            ),
          ),
        ),
        textBubbleContentFormat: v.optional(v.picklist(['richText', 'markdown']), 'richText'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:templateSlug/preview/startChat',
    sValidator('param', v.object({ templateSlug: v.string() })),
    sValidator(
      'json',
      v.object({
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            ),
          ),
        ),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
        message: v.optional(
          v.pipe(
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.description(
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            ),
          ),
        ),
        isStreamEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          ),
        ),
        isOnlyRegistering: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          ),
        ),
        prefilledVariables: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            ),
          ),
        ),
        textBubbleContentFormat: v.optional(v.picklist(['richText', 'markdown']), 'richText'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/usage',
    sValidator(
      'query',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/invoices',
    sValidator(
      'query',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
