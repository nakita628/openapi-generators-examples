import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId/spaces/:spaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.Union([
                Schema.Unknown.check(
                  Schema.makeFilter((input) => typeof input !== 'string' || input.length >= 1),
                ),
                Schema.Null,
              ]),
            ),
            icon: Schema.optionalKey(
              Schema.Union([
                Schema.Union([Schema.Union([Schema.String, Schema.String]), Schema.Null]),
                Schema.Null,
              ]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'icon'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ icon: Schema.optionalKey(Schema.String), name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
          folderId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          typebot: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedThemeTemplateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            groups: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  title: Schema.String,
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  blocks: Schema.Array(
                    Schema.Union([
                      StartSchema,
                      Schema.Union([
                        TextSchema,
                        ImageSchema,
                        VideoSchema,
                        EmbedSchema,
                        AudioSchema,
                      ]),
                      Schema.Union([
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
                      Schema.Union([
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
                      Schema.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Webhook').annotate({
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    bodyPath: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  queryParams: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                  headers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                  method: Schema.optionalKey(
                                    Schema.Literals([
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
                                  ),
                                  url: Schema.optionalKey(Schema.String),
                                  body: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      Schema.Union([
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('openai'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.Literal('Create chat completion'),
                                model: Schema.optionalKey(Schema.String),
                                messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                tools: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                temperature: Schema.optionalKey(
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                ),
                                responseMapping: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.Literal('Create speech'),
                                model: Schema.optionalKey(Schema.String),
                                input: Schema.optionalKey(Schema.String),
                                instructions: Schema.optionalKey(Schema.String),
                                voice: Schema.optionalKey(
                                  Schema.Literals([
                                    'alloy',
                                    'echo',
                                    'fable',
                                    'onyx',
                                    'nova',
                                    'shimmer',
                                  ]),
                                ),
                                saveUrlInVariableId: Schema.optionalKey(Schema.String),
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
            events: Schema.optionalKey(
              Schema.Tuple([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  type: Schema.Literal('start'),
                }),
              ]),
            ),
            theme: Schema.optionalKey(
              Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    font: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Union([
                          GoogleSchema,
                          Schema.Struct({
                            type: Schema.Literal('Custom'),
                            family: Schema.optionalKey(Schema.String),
                            css: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Deprecated, use `css` instead',
                              }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                        content: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    progressBar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        color: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                        thickness: Schema.optionalKey(Schema.Number),
                        position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                      }),
                    ),
                  }),
                ),
                chat: Schema.optionalKey(
                  Schema.Struct({
                    container: Schema.optionalKey(
                      Schema.Struct({
                        maxWidth: Schema.optionalKey(Schema.String),
                        maxHeight: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    guestAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    hostBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    buttons: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    inputs: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                        placeholderColor: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    roundness: Schema.optionalKey(
                      Schema.Literals(['none', 'medium', 'large']).annotate({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      }),
                    ),
                    buttonsInput: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                      }),
                    ),
                  }),
                ),
                customCss: Schema.optionalKey(Schema.String),
              }),
            ),
            settings: Schema.optionalKey(
              Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                    isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                    isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                    isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                    isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                    rememberUser: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                      }),
                    ),
                    systemMessages: Schema.optionalKey(
                      Schema.Struct({
                        invalidMessage: Schema.optionalKey(Schema.String),
                        botClosed: Schema.optionalKey(Schema.String),
                        networkErrorTitle: Schema.optionalKey(Schema.String),
                        networkErrorMessage: Schema.optionalKey(Schema.String),
                        popupBlockedTitle: Schema.optionalKey(Schema.String),
                        popupBlockedDescription: Schema.optionalKey(Schema.String),
                        popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                        fileUploadError: Schema.optionalKey(Schema.String),
                        fileUploadSizeError: Schema.optionalKey(Schema.String),
                        whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(Schema.Boolean),
                    speed: Schema.optionalKey(Schema.Number),
                    maxDelay: Schema.optionalKey(Schema.Number),
                    delayBetweenBubbles: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ),
                    ),
                    isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    imageUrl: Schema.optionalKey(Schema.String),
                    favIconUrl: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                    googleTagManagerId: Schema.optionalKey(Schema.String),
                    allowIndexing: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                whatsApp: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    startCondition: Schema.optionalKey(
                      Schema.Struct({
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                        comparisons: Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            comparisonOperator: Schema.optionalKey(
                              Schema.Literals([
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
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0.01),
                        Schema.isLessThanOrEqualTo(48),
                      ).annotate({
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                    webhookForwardingEventTypes: Schema.optionalKey(
                      Schema.Array(Schema.Literals(['all', 'errorStatuses', 'marketingStatuses'])),
                    ),
                  }),
                ),
                publicShare: Schema.optionalKey(
                  Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                ),
                security: Schema.optionalKey(
                  Schema.Struct({
                    allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              }),
            ),
            folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            variables: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  isSessionVariable: Schema.optionalKey(Schema.Boolean),
                  value: Schema.optionalKey(
                    Schema.Union([
                      Schema.Union([
                        Schema.String,
                        Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                      ]),
                      Schema.Null,
                    ]),
                  ),
                }),
              ),
            ),
            edges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  from: Schema.Union([
                    Schema.Struct({
                      blockId: Schema.String,
                      itemId: Schema.optionalKey(Schema.String),
                      pathId: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({ eventId: Schema.String }),
                  ]),
                  to: Schema.Struct({
                    groupId: Schema.String,
                    blockId: Schema.optionalKey(Schema.String),
                  }),
                }),
              ),
            ),
            resultsTablePreferences: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  columnsOrder: Schema.Array(Schema.String),
                  columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                  columnsWidth: Schema.Record(Schema.String, Schema.Number),
                }),
                Schema.Null,
              ]),
            ),
            publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          migrateToLatestVersion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'If enabled, the typebot will be converted to the latest schema version',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/typebots/:typebotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebot: Schema.Union([
            Schema.Struct({
              version: Schema.optionalKey(Schema.Literals(['6', '6.1'])),
              name: Schema.optionalKey(Schema.String),
              icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              selectedThemeTemplateId: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Null]),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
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
                        Schema.Union([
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
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                AskAssistantSchema,
                                AskModelSchema,
                                GenerateVariablesSchema,
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  input: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  voice: Schema.optionalKey(Schema.Unknown),
                                  saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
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
              theme: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
              ),
              settings: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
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
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              ),
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              variables: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
              ),
              edges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
              ),
              resultsTablePreferences: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    columnsOrder: Schema.Array(Schema.String),
                    columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                    columnsWidth: Schema.Record(Schema.String, Schema.Number),
                  }),
                  Schema.Null,
                ]),
              ),
              publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              isClosed: Schema.optionalKey(Schema.Boolean),
              whatsAppCredentialsId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              riskLevel: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
              events: Schema.optionalKey(
                Schema.Tuple([
                  Schema.Struct({
                    id: Schema.String,
                    outgoingEdgeId: Schema.optionalKey(Schema.String),
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    type: Schema.Literal('start'),
                  }),
                ]),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              spaceId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            Schema.Struct({
              version: Schema.optionalKey(Schema.Literals(['3', '4', '5'])),
              name: Schema.optionalKey(Schema.String),
              icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              selectedThemeTemplateId: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Null]),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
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
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                dynamicVariableId: Schema.optionalKey(Schema.String),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isRequired: Schema.optionalKey(Schema.Boolean),
                                isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                    clear: Schema.optionalKey(Schema.Unknown),
                                    skip: Schema.optionalKey(Schema.Unknown),
                                    success: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                allowedFileTypes: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    types: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                capture: Schema.optionalKey(
                                  Schema.Literals(['environment', 'user']),
                                ),
                                sizeLimit: Schema.optionalKey(Schema.Number),
                                visibility: Schema.optionalKey(
                                  Schema.Literals(['Auto', 'Public', 'Private']),
                                ),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                pictureSrc: Schema.optionalKey(Schema.Unknown),
                                title: Schema.optionalKey(Schema.Unknown),
                                description: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                dynamicItems: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                    descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                    pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                aPercent: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(100),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                  cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                  totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                InsertARowSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
              ),
              theme: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
              ),
              settings: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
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
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              ),
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              variables: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
              ),
              edges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
              ),
              resultsTablePreferences: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    columnsOrder: Schema.Array(Schema.String),
                    columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                    columnsWidth: Schema.Record(Schema.String, Schema.Number),
                  }),
                  Schema.Null,
                ]),
              ),
              publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              isClosed: Schema.optionalKey(Schema.Boolean),
              whatsAppCredentialsId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              riskLevel: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
              events: Schema.optionalKey(Schema.Null),
              updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              spaceId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
          ]),
          overwrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/unpublish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/publishedTypebot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          migrateToLatestVersion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'If enabled, the typebot will be converted to the latest schema version',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/import',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
          typebot: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                version: Schema.Literals(['6', '6.1']),
                name: Schema.String,
                events: Schema.Tuple([
                  Schema.Struct({
                    id: Schema.String,
                    outgoingEdgeId: Schema.optionalKey(Schema.String),
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    type: Schema.Literal('start'),
                  }),
                ]),
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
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
                        Schema.Union([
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
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                AskAssistantSchema,
                                AskModelSchema,
                                GenerateVariablesSchema,
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  input: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  voice: Schema.optionalKey(Schema.Unknown),
                                  saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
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
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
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
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
                icon: Schema.Union([Schema.String, Schema.Null]),
                folderId: Schema.Union([Schema.String, Schema.Null]),
                resultsTablePreferences: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      columnsOrder: Schema.Array(Schema.String),
                      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                      columnsWidth: Schema.Record(Schema.String, Schema.Number),
                    }),
                    Schema.Null,
                  ]),
                ),
                selectedThemeTemplateId: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Null]),
                ),
                workspaceId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                version: Schema.Literals(['3', '4', '5']),
                name: Schema.String,
                events: Schema.Null,
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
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
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                dynamicVariableId: Schema.optionalKey(Schema.String),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isRequired: Schema.optionalKey(Schema.Boolean),
                                isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                    clear: Schema.optionalKey(Schema.Unknown),
                                    skip: Schema.optionalKey(Schema.Unknown),
                                    success: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                allowedFileTypes: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    types: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                capture: Schema.optionalKey(
                                  Schema.Literals(['environment', 'user']),
                                ),
                                sizeLimit: Schema.optionalKey(Schema.Number),
                                visibility: Schema.optionalKey(
                                  Schema.Literals(['Auto', 'Public', 'Private']),
                                ),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                pictureSrc: Schema.optionalKey(Schema.Unknown),
                                title: Schema.optionalKey(Schema.Unknown),
                                description: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                dynamicItems: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                    descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                    pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                aPercent: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(100),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                  cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                  totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                InsertARowSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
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
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
                icon: Schema.Union([Schema.String, Schema.Null]),
                folderId: Schema.Union([Schema.String, Schema.Null]),
                resultsTablePreferences: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      columnsOrder: Schema.Array(Schema.String),
                      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                      columnsWidth: Schema.Record(Schema.String, Schema.Number),
                    }),
                    Schema.Null,
                  ]),
                ),
                selectedThemeTemplateId: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Null]),
                ),
                workspaceId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
          templateSlug: Schema.optionalKey(Schema.String),
          folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          fromTemplate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resultIds: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String.annotate({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/transcript',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String.annotate({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/themeTemplates',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ themeTemplateId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          name: Schema.String,
          theme: Schema.Struct({
            general: Schema.optionalKey(
              Schema.Struct({
                font: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.Union([
                      GoogleSchema,
                      Schema.Struct({
                        type: Schema.Literal('Custom'),
                        family: Schema.optionalKey(Schema.String),
                        css: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Deprecated, use `css` instead' }),
                        ),
                      }),
                    ]),
                  ]),
                ),
                background: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                    content: Schema.optionalKey(Schema.String),
                  }),
                ),
                progressBar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    color: Schema.optionalKey(Schema.String),
                    backgroundColor: Schema.optionalKey(Schema.String),
                    placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                    thickness: Schema.optionalKey(Schema.Number),
                    position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                  }),
                ),
              }),
            ),
            chat: Schema.optionalKey(
              Schema.Struct({
                container: Schema.optionalKey(
                  Schema.Struct({
                    maxWidth: Schema.optionalKey(Schema.String),
                    maxHeight: Schema.optionalKey(Schema.String),
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                hostAvatar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
                guestAvatar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
                hostBubbles: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                guestBubbles: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                buttons: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                inputs: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                    placeholderColor: Schema.optionalKey(Schema.String),
                  }),
                ),
                roundness: Schema.optionalKey(
                  Schema.Literals(['none', 'medium', 'large']).annotate({
                    description: 'Deprecated, use `container.border.roundeness` instead',
                  }),
                ),
                buttonsInput: Schema.optionalKey(
                  Schema.Struct({
                    layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                  }),
                ),
              }),
            ),
            customCss: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ themeTemplateId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/custom-domains',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'hub.challenge': Schema.String, 'hub.verify_token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-hub-signature-256': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folderId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folderId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          folder: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            parentFolderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          parentFolderId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9a-z]+$/))),
          folderName: Schema.optionalKey(Schema.String),
          workspaceId: Schema.String,
          parentFolderId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/me',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updates: Schema.Struct({
            onboardingCategories: Schema.optionalKey(Schema.Array(Schema.String)),
            displayedInAppNotifications: Schema.optionalKey(
              Schema.Union([Schema.Record(Schema.String, Schema.Boolean), Schema.Null]),
            ),
            groupTitlesAutoGeneration: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  isEnabled: Schema.optionalKey(Schema.Boolean),
                  provider: Schema.optionalKey(Schema.String),
                  credentialsId: Schema.optionalKey(Schema.String),
                  model: Schema.optionalKey(Schema.String),
                  prompt: Schema.optionalKey(Schema.String),
                }),
                Schema.Null,
              ]),
            ),
            name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            image: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            company: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            graphNavigation: Schema.optionalKey(
              Schema.Union([Schema.Literals(['MOUSE', 'TRACKPAD']), Schema.Null]),
            ),
            preferredAppAppearance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            preferredLanguage: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            referral: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me/api-tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/me/api-tokens',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({
            description: 'The session ID you got from the [startChat](./start-chat) response.',
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('text'),
                  text: Schema.String,
                  metadata: Schema.optionalKey(
                    Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                  ),
                  attachedFileUrls: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Can only be provided if current input block is a text input block that allows attachments',
                    }),
                  ),
                }),
                Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                }),
                Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
              ]),
              Schema.Null,
            ]),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/preview/startChat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                type: Schema.Literal('text'),
                text: Schema.String,
                metadata: Schema.optionalKey(
                  Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                ),
                attachedFileUrls: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
              Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
            ]).annotate({
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            }),
          ),
          isStreamEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          }),
          isOnlyRegistering: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          }),
          prefilledVariables: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            }),
          ),
          isProgressBarEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Override whether progress tracking is enabled for this preview session.',
            }),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:templateSlug/preview/startChat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateSlug: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                type: Schema.Literal('text'),
                text: Schema.String,
                metadata: Schema.optionalKey(
                  Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                ),
                attachedFileUrls: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
              Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
            ]).annotate({
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            }),
          ),
          isStreamEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          }),
          isOnlyRegistering: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          }),
          prefilledVariables: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            }),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/usage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
