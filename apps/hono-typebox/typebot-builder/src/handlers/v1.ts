import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timeFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('today'),
              Type.Literal('last7Days'),
              Type.Literal('last30Days'),
              Type.Literal('monthToDate'),
              Type.Literal('lastMonth'),
              Type.Literal('yearToDate'),
              Type.Literal('allTime'),
            ],
            { default: 'last7Days' },
          ),
        ),
        timeZone: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/stats',
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timeFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('today'),
              Type.Literal('last7Days'),
              Type.Literal('last30Days'),
              Type.Literal('monthToDate'),
              Type.Literal('lastMonth'),
              Type.Literal('yearToDate'),
              Type.Literal('allTime'),
            ],
            { default: 'last7Days' },
          ),
        ),
        timeZone: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId/spaces/:spaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ minLength: 1 }),
        spaceId: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
          icon: Type.Optional(
            Type.Union([
              Type.Union([Type.Union([Type.String(), Type.String()]), Type.Null()]),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces',
    tbValidator('json', Type.Object({ icon: Type.Optional(Type.String()), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ name: Type.Optional(Type.String()), icon: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/invitations',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots',
    tbValidator(
      'query',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
        folderId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots',
    tbValidator(
      'json',
      Type.Object({
        workspaceId: Type.String(),
        typebot: Type.Object({
          name: Type.Optional(Type.String()),
          icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          selectedThemeTemplateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          groups: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                title: Type.String(),
                graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                blocks: Type.Array(
                  Type.Union([
                    StartSchema,
                    Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                    Type.Union([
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
                    Type.Union([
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
                    Type.Union([
                      ChatwootSchema,
                      GoogleAnalyticsSchema,
                      OpenaiSchema,
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      Type.Object({
                        id: Type.String(),
                        outgoingEdgeId: Type.Optional(Type.String()),
                        type: Type.Literal('Webhook', {
                          description: 'Legacy name for HTTP Request block',
                        }),
                        options: Type.Optional(
                          Type.Object({
                            variablesForTest: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  variableId: Type.Optional(Type.Any()),
                                  value: Type.Optional(Type.Any()),
                                }),
                              ),
                            ),
                            responseVariableMapping: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  variableId: Type.Optional(Type.Any()),
                                  bodyPath: Type.Optional(Type.Any()),
                                }),
                              ),
                            ),
                            isCustomBody: Type.Optional(Type.Boolean()),
                            isExecutedOnClient: Type.Optional(Type.Boolean()),
                            webhook: Type.Optional(
                              Type.Object({
                                queryParams: Type.Optional(Type.Array(Type.Any())),
                                headers: Type.Optional(Type.Array(Type.Any())),
                                method: Type.Optional(
                                  Type.Union([
                                    Type.Literal('POST'),
                                    Type.Literal('GET'),
                                    Type.Literal('PUT'),
                                    Type.Literal('DELETE'),
                                    Type.Literal('PATCH'),
                                    Type.Literal('HEAD'),
                                    Type.Literal('CONNECT'),
                                    Type.Literal('OPTIONS'),
                                    Type.Literal('TRACE'),
                                  ]),
                                ),
                                url: Type.Optional(Type.String()),
                                body: Type.Optional(Type.String()),
                              }),
                            ),
                            timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                            proxyCredentialsId: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    Type.Union([
                      Type.Object({
                        id: Type.String(),
                        outgoingEdgeId: Type.Optional(Type.String()),
                        type: Type.Literal('openai'),
                        options: Type.Optional(
                          Type.Union([
                            Type.Object({
                              baseUrl: Type.Optional(Type.String()),
                              apiVersion: Type.Optional(Type.String()),
                              credentialsId: Type.Optional(Type.String()),
                              action: Type.Optional(Type.Any()),
                            }),
                            Type.Object({
                              baseUrl: Type.Optional(Type.String()),
                              apiVersion: Type.Optional(Type.String()),
                              credentialsId: Type.Optional(Type.String()),
                              action: Type.Literal('Create chat completion'),
                              model: Type.Optional(Type.String()),
                              messages: Type.Optional(Type.Array(Type.Any())),
                              tools: Type.Optional(Type.Array(Type.Any())),
                              temperature: Type.Optional(Type.Union([Type.Any(), Type.Any()])),
                              responseMapping: Type.Optional(Type.Array(Type.Any())),
                            }),
                            AskAssistantSchema,
                            AskModelSchema,
                            GenerateVariablesSchema,
                            Type.Object({
                              baseUrl: Type.Optional(Type.String()),
                              apiVersion: Type.Optional(Type.String()),
                              credentialsId: Type.Optional(Type.String()),
                              action: Type.Literal('Create speech'),
                              model: Type.Optional(Type.String()),
                              input: Type.Optional(Type.String()),
                              instructions: Type.Optional(Type.String()),
                              voice: Type.Optional(
                                Type.Union([
                                  Type.Literal('alloy'),
                                  Type.Literal('echo'),
                                  Type.Literal('fable'),
                                  Type.Literal('onyx'),
                                  Type.Literal('nova'),
                                  Type.Literal('shimmer'),
                                ]),
                              ),
                              saveUrlInVariableId: Type.Optional(Type.String()),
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
          events: Type.Optional(
            Type.Tuple([
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                type: Type.Literal('start'),
              }),
            ]),
          ),
          theme: Type.Optional(
            Type.Object({
              general: Type.Optional(
                Type.Object({
                  font: Type.Optional(
                    Type.Union([
                      Type.String(),
                      Type.Union([
                        GoogleSchema,
                        Type.Object({
                          type: Type.Literal('Custom'),
                          family: Type.Optional(Type.String()),
                          css: Type.Optional(Type.String()),
                          url: Type.Optional(
                            Type.String({ description: 'Deprecated, use `css` instead' }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Type.Optional(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('Color'),
                          Type.Literal('Image'),
                          Type.Literal('None'),
                        ]),
                      ),
                      content: Type.Optional(Type.String()),
                    }),
                  ),
                  progressBar: Type.Optional(
                    Type.Object({
                      isEnabled: Type.Optional(Type.Boolean()),
                      color: Type.Optional(Type.String()),
                      backgroundColor: Type.Optional(Type.String()),
                      placement: Type.Optional(
                        Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                      ),
                      thickness: Type.Optional(Type.Number()),
                      position: Type.Optional(
                        Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                      ),
                    }),
                  ),
                }),
              ),
              chat: Type.Optional(
                Type.Object({
                  container: Type.Optional(
                    Type.Object({
                      maxWidth: Type.Optional(Type.String()),
                      maxHeight: Type.Optional(Type.String()),
                      backgroundColor: Type.Optional(Type.String()),
                      color: Type.Optional(Type.String()),
                      blur: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      shadow: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('sm'),
                          Type.Literal('md'),
                          Type.Literal('lg'),
                          Type.Literal('xl'),
                          Type.Literal('2xl'),
                        ]),
                      ),
                      border: Type.Optional(
                        Type.Object({
                          thickness: Type.Optional(Type.Number()),
                          color: Type.Optional(Type.String()),
                          roundeness: Type.Optional(
                            Type.Union([
                              Type.Literal('none'),
                              Type.Literal('medium'),
                              Type.Literal('large'),
                              Type.Literal('custom'),
                            ]),
                          ),
                          customRoundeness: Type.Optional(Type.Number()),
                          opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Type.Optional(
                    Type.Object({
                      isEnabled: Type.Optional(Type.Boolean()),
                      url: Type.Optional(Type.String()),
                    }),
                  ),
                  guestAvatar: Type.Optional(
                    Type.Object({
                      isEnabled: Type.Optional(Type.Boolean()),
                      url: Type.Optional(Type.String()),
                    }),
                  ),
                  hostBubbles: Type.Optional(
                    Type.Object({
                      backgroundColor: Type.Optional(Type.String()),
                      color: Type.Optional(Type.String()),
                      blur: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      shadow: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('sm'),
                          Type.Literal('md'),
                          Type.Literal('lg'),
                          Type.Literal('xl'),
                          Type.Literal('2xl'),
                        ]),
                      ),
                      border: Type.Optional(
                        Type.Object({
                          thickness: Type.Optional(Type.Number()),
                          color: Type.Optional(Type.String()),
                          roundeness: Type.Optional(
                            Type.Union([
                              Type.Literal('none'),
                              Type.Literal('medium'),
                              Type.Literal('large'),
                              Type.Literal('custom'),
                            ]),
                          ),
                          customRoundeness: Type.Optional(Type.Number()),
                          opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Type.Optional(
                    Type.Object({
                      backgroundColor: Type.Optional(Type.String()),
                      color: Type.Optional(Type.String()),
                      blur: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      shadow: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('sm'),
                          Type.Literal('md'),
                          Type.Literal('lg'),
                          Type.Literal('xl'),
                          Type.Literal('2xl'),
                        ]),
                      ),
                      border: Type.Optional(
                        Type.Object({
                          thickness: Type.Optional(Type.Number()),
                          color: Type.Optional(Type.String()),
                          roundeness: Type.Optional(
                            Type.Union([
                              Type.Literal('none'),
                              Type.Literal('medium'),
                              Type.Literal('large'),
                              Type.Literal('custom'),
                            ]),
                          ),
                          customRoundeness: Type.Optional(Type.Number()),
                          opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        }),
                      ),
                    }),
                  ),
                  buttons: Type.Optional(
                    Type.Object({
                      backgroundColor: Type.Optional(Type.String()),
                      color: Type.Optional(Type.String()),
                      blur: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      shadow: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('sm'),
                          Type.Literal('md'),
                          Type.Literal('lg'),
                          Type.Literal('xl'),
                          Type.Literal('2xl'),
                        ]),
                      ),
                      border: Type.Optional(
                        Type.Object({
                          thickness: Type.Optional(Type.Number()),
                          color: Type.Optional(Type.String()),
                          roundeness: Type.Optional(
                            Type.Union([
                              Type.Literal('none'),
                              Type.Literal('medium'),
                              Type.Literal('large'),
                              Type.Literal('custom'),
                            ]),
                          ),
                          customRoundeness: Type.Optional(Type.Number()),
                          opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        }),
                      ),
                    }),
                  ),
                  inputs: Type.Optional(
                    Type.Object({
                      backgroundColor: Type.Optional(Type.String()),
                      color: Type.Optional(Type.String()),
                      blur: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      shadow: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('sm'),
                          Type.Literal('md'),
                          Type.Literal('lg'),
                          Type.Literal('xl'),
                          Type.Literal('2xl'),
                        ]),
                      ),
                      border: Type.Optional(
                        Type.Object({
                          thickness: Type.Optional(Type.Number()),
                          color: Type.Optional(Type.String()),
                          roundeness: Type.Optional(
                            Type.Union([
                              Type.Literal('none'),
                              Type.Literal('medium'),
                              Type.Literal('large'),
                              Type.Literal('custom'),
                            ]),
                          ),
                          customRoundeness: Type.Optional(Type.Number()),
                          opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        }),
                      ),
                      placeholderColor: Type.Optional(Type.String()),
                    }),
                  ),
                  roundness: Type.Optional(
                    Type.Union(
                      [Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')],
                      { description: 'Deprecated, use `container.border.roundeness` instead' },
                    ),
                  ),
                  buttonsInput: Type.Optional(
                    Type.Object({
                      layout: Type.Optional(
                        Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                      ),
                    }),
                  ),
                }),
              ),
              customCss: Type.Optional(Type.String()),
            }),
          ),
          settings: Type.Optional(
            Type.Object({
              general: Type.Optional(
                Type.Object({
                  isBrandingEnabled: Type.Optional(Type.Boolean()),
                  isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
                  isInputPrefillEnabled: Type.Optional(Type.Boolean()),
                  isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
                  isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
                  rememberUser: Type.Optional(
                    Type.Object({
                      isEnabled: Type.Optional(Type.Boolean()),
                      storage: Type.Optional(
                        Type.Union([Type.Literal('session'), Type.Literal('local')]),
                      ),
                    }),
                  ),
                  systemMessages: Type.Optional(
                    Type.Object({
                      invalidMessage: Type.Optional(Type.String()),
                      botClosed: Type.Optional(Type.String()),
                      networkErrorTitle: Type.Optional(Type.String()),
                      networkErrorMessage: Type.Optional(Type.String()),
                      popupBlockedTitle: Type.Optional(Type.String()),
                      popupBlockedDescription: Type.Optional(Type.String()),
                      popupBlockedButtonLabel: Type.Optional(Type.String()),
                      fileUploadError: Type.Optional(Type.String()),
                      fileUploadSizeError: Type.Optional(Type.String()),
                      whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
                    }),
                  ),
                }),
              ),
              typingEmulation: Type.Optional(
                Type.Object({
                  enabled: Type.Optional(Type.Boolean()),
                  speed: Type.Optional(Type.Number()),
                  maxDelay: Type.Optional(Type.Number()),
                  delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
                  isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
                }),
              ),
              metadata: Type.Optional(
                Type.Object({
                  title: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  imageUrl: Type.Optional(Type.String()),
                  favIconUrl: Type.Optional(Type.String()),
                  customHeadCode: Type.Optional(Type.String()),
                  googleTagManagerId: Type.Optional(Type.String()),
                  allowIndexing: Type.Optional(Type.Boolean()),
                }),
              ),
              whatsApp: Type.Optional(
                Type.Object({
                  isEnabled: Type.Optional(Type.Boolean()),
                  startCondition: Type.Optional(
                    Type.Object({
                      logicalOperator: Type.Optional(
                        Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                      ),
                      comparisons: Type.Array(
                        Type.Object({
                          id: Type.String(),
                          comparisonOperator: Type.Optional(
                            Type.Union([
                              Type.Literal('Equal to'),
                              Type.Literal('Not equal'),
                              Type.Literal('Contains'),
                              Type.Literal('Does not contain'),
                              Type.Literal('Greater than'),
                              Type.Literal('Greater or equal to'),
                              Type.Literal('Less than'),
                              Type.Literal('Less or equal to'),
                              Type.Literal('Is set'),
                              Type.Literal('Is empty'),
                              Type.Literal('Starts with'),
                              Type.Literal('Ends with'),
                              Type.Literal('Matches regex'),
                              Type.Literal('Does not match regex'),
                            ]),
                          ),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    }),
                  ),
                  sessionExpiryTimeout: Type.Optional(
                    Type.Number({
                      minimum: 0.01,
                      maximum: 48,
                      description: 'Expiration delay in hours after latest interaction',
                    }),
                  ),
                  errorAndMarketingStatusWebhookForwardUrl: Type.Optional(
                    Type.String({ format: 'uri' }),
                  ),
                  isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
                  webhookForwardingEventTypes: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Literal('all'),
                        Type.Literal('errorStatuses'),
                        Type.Literal('marketingStatuses'),
                      ]),
                    ),
                  ),
                }),
              ),
              publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
              security: Type.Optional(
                Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
              ),
            }),
          ),
          folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          variables: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                name: Type.String(),
                isSessionVariable: Type.Optional(Type.Boolean()),
                value: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.String(),
                      Type.Array(Type.Union([Type.String(), Type.Null()])),
                    ]),
                    Type.Null(),
                  ]),
                ),
              }),
            ),
          ),
          edges: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                from: Type.Union([
                  Type.Object({
                    blockId: Type.String(),
                    itemId: Type.Optional(Type.String()),
                    pathId: Type.Optional(Type.String()),
                  }),
                  Type.Object({ eventId: Type.String() }),
                ]),
                to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
              }),
            ),
          ),
          resultsTablePreferences: Type.Optional(
            Type.Union([
              Type.Object({
                columnsOrder: Type.Array(Type.String()),
                columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
                  propertyNames: Type.String(),
                }),
                columnsWidth: Type.Record(Type.String(), Type.Number(), {
                  propertyNames: Type.String(),
                }),
              }),
              Type.Null(),
            ]),
          ),
          publicId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          customDomain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        migrateToLatestVersion: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/typebots/:typebotId',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        typebot: Type.Union([
          Type.Object({
            version: Type.Optional(Type.Union([Type.Literal('6'), Type.Literal('6.1')])),
            name: Type.Optional(Type.String()),
            icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            selectedThemeTemplateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            groups: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  title: Type.String(),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  blocks: Type.Array(
                    Type.Union([
                      StartSchema,
                      Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      Type.Union([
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
                      Type.Union([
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
                      Type.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Webhook', {
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      Type.Union([
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('openai'),
                          options: Type.Optional(
                            Type.Union([
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                              }),
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                model: Type.Optional(Type.Any()),
                                messages: Type.Optional(Type.Any()),
                                tools: Type.Optional(Type.Any()),
                                temperature: Type.Optional(Type.Any()),
                                responseMapping: Type.Optional(Type.Any()),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                model: Type.Optional(Type.Any()),
                                input: Type.Optional(Type.Any()),
                                instructions: Type.Optional(Type.Any()),
                                voice: Type.Optional(Type.Any()),
                                saveUrlInVariableId: Type.Optional(Type.Any()),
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
            theme: Type.Optional(
              Type.Object({
                general: Type.Optional(
                  Type.Object({
                    font: Type.Optional(
                      Type.Union([
                        Type.String(),
                        Type.Union([
                          GoogleSchema,
                          Type.Object({
                            type: Type.Literal('Custom'),
                            family: Type.Optional(Type.String()),
                            css: Type.Optional(Type.String()),
                            url: Type.Optional(
                              Type.String({ description: 'Deprecated, use `css` instead' }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Type.Optional(
                      Type.Object({
                        type: Type.Optional(
                          Type.Union([
                            Type.Literal('Color'),
                            Type.Literal('Image'),
                            Type.Literal('None'),
                          ]),
                        ),
                        content: Type.Optional(Type.String()),
                      }),
                    ),
                    progressBar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        color: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        placement: Type.Optional(
                          Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                        ),
                        thickness: Type.Optional(Type.Number()),
                        position: Type.Optional(
                          Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                        ),
                      }),
                    ),
                  }),
                ),
                chat: Type.Optional(
                  Type.Object({
                    container: Type.Optional(
                      Type.Object({
                        maxWidth: Type.Optional(Type.String()),
                        maxHeight: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    guestAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    hostBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    buttons: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    inputs: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                        placeholderColor: Type.Optional(Type.String()),
                      }),
                    ),
                    roundness: Type.Optional(
                      Type.Union(
                        [Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')],
                        { description: 'Deprecated, use `container.border.roundeness` instead' },
                      ),
                    ),
                    buttonsInput: Type.Optional(
                      Type.Object({
                        layout: Type.Optional(
                          Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                        ),
                      }),
                    ),
                  }),
                ),
                customCss: Type.Optional(Type.String()),
              }),
            ),
            settings: Type.Optional(
              Type.Object({
                general: Type.Optional(
                  Type.Object({
                    isBrandingEnabled: Type.Optional(Type.Boolean()),
                    isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
                    isInputPrefillEnabled: Type.Optional(Type.Boolean()),
                    isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
                    isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
                    rememberUser: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        storage: Type.Optional(
                          Type.Union([Type.Literal('session'), Type.Literal('local')]),
                        ),
                      }),
                    ),
                    systemMessages: Type.Optional(
                      Type.Object({
                        invalidMessage: Type.Optional(Type.String()),
                        botClosed: Type.Optional(Type.String()),
                        networkErrorTitle: Type.Optional(Type.String()),
                        networkErrorMessage: Type.Optional(Type.String()),
                        popupBlockedTitle: Type.Optional(Type.String()),
                        popupBlockedDescription: Type.Optional(Type.String()),
                        popupBlockedButtonLabel: Type.Optional(Type.String()),
                        fileUploadError: Type.Optional(Type.String()),
                        fileUploadSizeError: Type.Optional(Type.String()),
                        whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Type.Optional(
                  Type.Object({
                    enabled: Type.Optional(Type.Boolean()),
                    speed: Type.Optional(Type.Number()),
                    maxDelay: Type.Optional(Type.Number()),
                    delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
                    isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
                  }),
                ),
                metadata: Type.Optional(
                  Type.Object({
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    imageUrl: Type.Optional(Type.String()),
                    favIconUrl: Type.Optional(Type.String()),
                    customHeadCode: Type.Optional(Type.String()),
                    googleTagManagerId: Type.Optional(Type.String()),
                    allowIndexing: Type.Optional(Type.Boolean()),
                  }),
                ),
                whatsApp: Type.Optional(
                  Type.Object({
                    isEnabled: Type.Optional(Type.Boolean()),
                    startCondition: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Array(
                          Type.Object({
                            id: Type.String(),
                            comparisonOperator: Type.Optional(
                              Type.Union([
                                Type.Literal('Equal to'),
                                Type.Literal('Not equal'),
                                Type.Literal('Contains'),
                                Type.Literal('Does not contain'),
                                Type.Literal('Greater than'),
                                Type.Literal('Greater or equal to'),
                                Type.Literal('Less than'),
                                Type.Literal('Less or equal to'),
                                Type.Literal('Is set'),
                                Type.Literal('Is empty'),
                                Type.Literal('Starts with'),
                                Type.Literal('Ends with'),
                                Type.Literal('Matches regex'),
                                Type.Literal('Does not match regex'),
                              ]),
                            ),
                            value: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Type.Optional(
                      Type.Number({
                        minimum: 0.01,
                        maximum: 48,
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Type.Optional(
                      Type.String({ format: 'uri' }),
                    ),
                    isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
                    webhookForwardingEventTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('all'),
                          Type.Literal('errorStatuses'),
                          Type.Literal('marketingStatuses'),
                        ]),
                      ),
                    ),
                  }),
                ),
                publicShare: Type.Optional(
                  Type.Object({ isEnabled: Type.Optional(Type.Boolean()) }),
                ),
                security: Type.Optional(
                  Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
                ),
              }),
            ),
            folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            variables: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  name: Type.String(),
                  isSessionVariable: Type.Optional(Type.Boolean()),
                  value: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.String(),
                        Type.Array(Type.Union([Type.String(), Type.Null()])),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
            ),
            edges: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  from: Type.Union([
                    Type.Object({
                      blockId: Type.String(),
                      itemId: Type.Optional(Type.String()),
                      pathId: Type.Optional(Type.String()),
                    }),
                    Type.Object({ eventId: Type.String() }),
                  ]),
                  to: Type.Object({
                    groupId: Type.String(),
                    blockId: Type.Optional(Type.String()),
                  }),
                }),
              ),
            ),
            resultsTablePreferences: Type.Optional(
              Type.Union([
                Type.Object({
                  columnsOrder: Type.Array(Type.String()),
                  columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
                    propertyNames: Type.String(),
                  }),
                  columnsWidth: Type.Record(Type.String(), Type.Number(), {
                    propertyNames: Type.String(),
                  }),
                }),
                Type.Null(),
              ]),
            ),
            publicId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            customDomain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            isClosed: Type.Optional(Type.Boolean()),
            whatsAppCredentialsId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            riskLevel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            events: Type.Optional(
              Type.Tuple([
                Type.Object({
                  id: Type.String(),
                  outgoingEdgeId: Type.Optional(Type.String()),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  type: Type.Literal('start'),
                }),
              ]),
            ),
            updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
            spaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
          Type.Object({
            version: Type.Optional(
              Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
            ),
            name: Type.Optional(Type.String()),
            icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            selectedThemeTemplateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            groups: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  title: Type.String(),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  blocks: Type.Array(
                    Type.Union([
                      StartSchema,
                      Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      Type.Union([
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
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('choice input'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              content: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                              displayCondition: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isMultipleChoice: Type.Optional(Type.Boolean()),
                              buttonLabel: Type.Optional(Type.String()),
                              dynamicVariableId: Type.Optional(Type.String()),
                              isSearchable: Type.Optional(Type.Boolean()),
                              searchInputPlaceholder: Type.Optional(Type.String()),
                              areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('file input'),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isRequired: Type.Optional(Type.Boolean()),
                              isMultipleAllowed: Type.Optional(Type.Boolean()),
                              labels: Type.Optional(
                                Type.Object({
                                  placeholder: Type.Optional(Type.Any()),
                                  button: Type.Optional(Type.Any()),
                                  clear: Type.Optional(Type.Any()),
                                  skip: Type.Optional(Type.Any()),
                                  success: Type.Optional(Type.Any()),
                                }),
                              ),
                              allowedFileTypes: Type.Optional(
                                Type.Object({
                                  isEnabled: Type.Optional(Type.Any()),
                                  types: Type.Optional(Type.Any()),
                                }),
                              ),
                              capture: Type.Optional(
                                Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                              ),
                              sizeLimit: Type.Optional(Type.Number()),
                              visibility: Type.Optional(
                                Type.Union([
                                  Type.Literal('Auto'),
                                  Type.Literal('Public'),
                                  Type.Literal('Private'),
                                ]),
                              ),
                            }),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('picture choice input'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              pictureSrc: Type.Optional(Type.Any()),
                              title: Type.Optional(Type.Any()),
                              description: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                              displayCondition: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isMultipleChoice: Type.Optional(Type.Boolean()),
                              isSearchable: Type.Optional(Type.Boolean()),
                              buttonLabel: Type.Optional(Type.String()),
                              searchInputPlaceholder: Type.Optional(Type.String()),
                              dynamicItems: Type.Optional(
                                Type.Object({
                                  isEnabled: Type.Optional(Type.Any()),
                                  titlesVariableId: Type.Optional(Type.Any()),
                                  descriptionsVariableId: Type.Optional(Type.Any()),
                                  pictureSrcsVariableId: Type.Optional(Type.Any()),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ]),
                      Type.Union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Condition'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              content: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(Type.Any()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('AB test'),
                          items: Type.Tuple([
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              path: Type.Optional(Type.Any()),
                            }),
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              path: Type.Optional(Type.Any()),
                            }),
                          ]),
                          options: Type.Optional(
                            Type.Object({
                              aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                            }),
                          ),
                        }),
                      ]),
                      Type.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Google Sheets'),
                          options: Type.Optional(
                            Type.Union([
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                referenceCell: Type.Optional(Type.Any()),
                                filter: Type.Optional(Type.Any()),
                                cellsToExtract: Type.Optional(Type.Any()),
                                totalRowsToExtract: Type.Optional(Type.Any()),
                              }),
                              InsertARowSchema,
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                cellsToUpsert: Type.Optional(Type.Any()),
                                referenceCell: Type.Optional(Type.Any()),
                                filter: Type.Optional(Type.Any()),
                              }),
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                              }),
                            ]),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Make.com'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Pabbly'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Webhook', {
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Zapier'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
            ),
            theme: Type.Optional(
              Type.Object({
                general: Type.Optional(
                  Type.Object({
                    font: Type.Optional(
                      Type.Union([
                        Type.String(),
                        Type.Union([
                          GoogleSchema,
                          Type.Object({
                            type: Type.Literal('Custom'),
                            family: Type.Optional(Type.String()),
                            css: Type.Optional(Type.String()),
                            url: Type.Optional(
                              Type.String({ description: 'Deprecated, use `css` instead' }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Type.Optional(
                      Type.Object({
                        type: Type.Optional(
                          Type.Union([
                            Type.Literal('Color'),
                            Type.Literal('Image'),
                            Type.Literal('None'),
                          ]),
                        ),
                        content: Type.Optional(Type.String()),
                      }),
                    ),
                    progressBar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        color: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        placement: Type.Optional(
                          Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                        ),
                        thickness: Type.Optional(Type.Number()),
                        position: Type.Optional(
                          Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                        ),
                      }),
                    ),
                  }),
                ),
                chat: Type.Optional(
                  Type.Object({
                    container: Type.Optional(
                      Type.Object({
                        maxWidth: Type.Optional(Type.String()),
                        maxHeight: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    guestAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    hostBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    buttons: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    inputs: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                        placeholderColor: Type.Optional(Type.String()),
                      }),
                    ),
                    roundness: Type.Optional(
                      Type.Union(
                        [Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')],
                        { description: 'Deprecated, use `container.border.roundeness` instead' },
                      ),
                    ),
                    buttonsInput: Type.Optional(
                      Type.Object({
                        layout: Type.Optional(
                          Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                        ),
                      }),
                    ),
                  }),
                ),
                customCss: Type.Optional(Type.String()),
              }),
            ),
            settings: Type.Optional(
              Type.Object({
                general: Type.Optional(
                  Type.Object({
                    isBrandingEnabled: Type.Optional(Type.Boolean()),
                    isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
                    isInputPrefillEnabled: Type.Optional(Type.Boolean()),
                    isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
                    isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
                    rememberUser: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        storage: Type.Optional(
                          Type.Union([Type.Literal('session'), Type.Literal('local')]),
                        ),
                      }),
                    ),
                    systemMessages: Type.Optional(
                      Type.Object({
                        invalidMessage: Type.Optional(Type.String()),
                        botClosed: Type.Optional(Type.String()),
                        networkErrorTitle: Type.Optional(Type.String()),
                        networkErrorMessage: Type.Optional(Type.String()),
                        popupBlockedTitle: Type.Optional(Type.String()),
                        popupBlockedDescription: Type.Optional(Type.String()),
                        popupBlockedButtonLabel: Type.Optional(Type.String()),
                        fileUploadError: Type.Optional(Type.String()),
                        fileUploadSizeError: Type.Optional(Type.String()),
                        whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Type.Optional(
                  Type.Object({
                    enabled: Type.Optional(Type.Boolean()),
                    speed: Type.Optional(Type.Number()),
                    maxDelay: Type.Optional(Type.Number()),
                    delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
                    isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
                  }),
                ),
                metadata: Type.Optional(
                  Type.Object({
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    imageUrl: Type.Optional(Type.String()),
                    favIconUrl: Type.Optional(Type.String()),
                    customHeadCode: Type.Optional(Type.String()),
                    googleTagManagerId: Type.Optional(Type.String()),
                    allowIndexing: Type.Optional(Type.Boolean()),
                  }),
                ),
                whatsApp: Type.Optional(
                  Type.Object({
                    isEnabled: Type.Optional(Type.Boolean()),
                    startCondition: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Array(
                          Type.Object({
                            id: Type.String(),
                            comparisonOperator: Type.Optional(
                              Type.Union([
                                Type.Literal('Equal to'),
                                Type.Literal('Not equal'),
                                Type.Literal('Contains'),
                                Type.Literal('Does not contain'),
                                Type.Literal('Greater than'),
                                Type.Literal('Greater or equal to'),
                                Type.Literal('Less than'),
                                Type.Literal('Less or equal to'),
                                Type.Literal('Is set'),
                                Type.Literal('Is empty'),
                                Type.Literal('Starts with'),
                                Type.Literal('Ends with'),
                                Type.Literal('Matches regex'),
                                Type.Literal('Does not match regex'),
                              ]),
                            ),
                            value: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Type.Optional(
                      Type.Number({
                        minimum: 0.01,
                        maximum: 48,
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Type.Optional(
                      Type.String({ format: 'uri' }),
                    ),
                    isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
                    webhookForwardingEventTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('all'),
                          Type.Literal('errorStatuses'),
                          Type.Literal('marketingStatuses'),
                        ]),
                      ),
                    ),
                  }),
                ),
                publicShare: Type.Optional(
                  Type.Object({ isEnabled: Type.Optional(Type.Boolean()) }),
                ),
                security: Type.Optional(
                  Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
                ),
              }),
            ),
            folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            variables: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  name: Type.String(),
                  isSessionVariable: Type.Optional(Type.Boolean()),
                  value: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.String(),
                        Type.Array(Type.Union([Type.String(), Type.Null()])),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
            ),
            edges: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  from: Type.Union([
                    Type.Object({
                      blockId: Type.String(),
                      itemId: Type.Optional(Type.String()),
                      pathId: Type.Optional(Type.String()),
                    }),
                    Type.Object({ eventId: Type.String() }),
                  ]),
                  to: Type.Object({
                    groupId: Type.String(),
                    blockId: Type.Optional(Type.String()),
                  }),
                }),
              ),
            ),
            resultsTablePreferences: Type.Optional(
              Type.Union([
                Type.Object({
                  columnsOrder: Type.Array(Type.String()),
                  columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
                    propertyNames: Type.String(),
                  }),
                  columnsWidth: Type.Record(Type.String(), Type.Number(), {
                    propertyNames: Type.String(),
                  }),
                }),
                Type.Null(),
              ]),
            ),
            publicId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            customDomain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            isClosed: Type.Optional(Type.Boolean()),
            whatsAppCredentialsId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            riskLevel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            events: Type.Optional(Type.Null()),
            updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
            spaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
        ]),
        overwrite: Type.Optional(
          Type.Boolean({
            description:
              'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/publish',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/unpublish',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/publishedTypebot',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        migrateToLatestVersion: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/import',
    tbValidator(
      'json',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
        typebot: Type.Optional(
          Type.Union([
            Type.Object({
              version: Type.Union([Type.Literal('6'), Type.Literal('6.1')]),
              name: Type.String(),
              events: Type.Tuple([
                Type.Object({
                  id: Type.String(),
                  outgoingEdgeId: Type.Optional(Type.String()),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  type: Type.Literal('start'),
                }),
              ]),
              groups: Type.Array(
                Type.Object({
                  id: Type.String(),
                  title: Type.String(),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  blocks: Type.Array(
                    Type.Union([
                      StartSchema,
                      Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      Type.Union([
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
                      Type.Union([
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
                      Type.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Webhook', {
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      Type.Union([
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('openai'),
                          options: Type.Optional(
                            Type.Union([
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                              }),
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                model: Type.Optional(Type.Any()),
                                messages: Type.Optional(Type.Any()),
                                tools: Type.Optional(Type.Any()),
                                temperature: Type.Optional(Type.Any()),
                                responseMapping: Type.Optional(Type.Any()),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              Type.Object({
                                baseUrl: Type.Optional(Type.Any()),
                                apiVersion: Type.Optional(Type.Any()),
                                credentialsId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                model: Type.Optional(Type.Any()),
                                input: Type.Optional(Type.Any()),
                                instructions: Type.Optional(Type.Any()),
                                voice: Type.Optional(Type.Any()),
                                saveUrlInVariableId: Type.Optional(Type.Any()),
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
              edges: Type.Array(
                Type.Object({
                  id: Type.String(),
                  from: Type.Union([
                    Type.Object({
                      blockId: Type.String(),
                      itemId: Type.Optional(Type.String()),
                      pathId: Type.Optional(Type.String()),
                    }),
                    Type.Object({ eventId: Type.String() }),
                  ]),
                  to: Type.Object({
                    groupId: Type.String(),
                    blockId: Type.Optional(Type.String()),
                  }),
                }),
              ),
              variables: Type.Array(
                Type.Object({
                  id: Type.String(),
                  name: Type.String(),
                  isSessionVariable: Type.Optional(Type.Boolean()),
                  value: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.String(),
                        Type.Array(Type.Union([Type.String(), Type.Null()])),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
              theme: Type.Object({
                general: Type.Optional(
                  Type.Object({
                    font: Type.Optional(
                      Type.Union([
                        Type.String(),
                        Type.Union([
                          GoogleSchema,
                          Type.Object({
                            type: Type.Literal('Custom'),
                            family: Type.Optional(Type.String()),
                            css: Type.Optional(Type.String()),
                            url: Type.Optional(
                              Type.String({ description: 'Deprecated, use `css` instead' }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Type.Optional(
                      Type.Object({
                        type: Type.Optional(
                          Type.Union([
                            Type.Literal('Color'),
                            Type.Literal('Image'),
                            Type.Literal('None'),
                          ]),
                        ),
                        content: Type.Optional(Type.String()),
                      }),
                    ),
                    progressBar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        color: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        placement: Type.Optional(
                          Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                        ),
                        thickness: Type.Optional(Type.Number()),
                        position: Type.Optional(
                          Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                        ),
                      }),
                    ),
                  }),
                ),
                chat: Type.Optional(
                  Type.Object({
                    container: Type.Optional(
                      Type.Object({
                        maxWidth: Type.Optional(Type.String()),
                        maxHeight: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    guestAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    hostBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    buttons: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    inputs: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                        placeholderColor: Type.Optional(Type.String()),
                      }),
                    ),
                    roundness: Type.Optional(
                      Type.Union(
                        [Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')],
                        { description: 'Deprecated, use `container.border.roundeness` instead' },
                      ),
                    ),
                    buttonsInput: Type.Optional(
                      Type.Object({
                        layout: Type.Optional(
                          Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                        ),
                      }),
                    ),
                  }),
                ),
                customCss: Type.Optional(Type.String()),
              }),
              settings: Type.Object({
                general: Type.Optional(
                  Type.Object({
                    isBrandingEnabled: Type.Optional(Type.Boolean()),
                    isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
                    isInputPrefillEnabled: Type.Optional(Type.Boolean()),
                    isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
                    isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
                    rememberUser: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        storage: Type.Optional(
                          Type.Union([Type.Literal('session'), Type.Literal('local')]),
                        ),
                      }),
                    ),
                    systemMessages: Type.Optional(
                      Type.Object({
                        invalidMessage: Type.Optional(Type.String()),
                        botClosed: Type.Optional(Type.String()),
                        networkErrorTitle: Type.Optional(Type.String()),
                        networkErrorMessage: Type.Optional(Type.String()),
                        popupBlockedTitle: Type.Optional(Type.String()),
                        popupBlockedDescription: Type.Optional(Type.String()),
                        popupBlockedButtonLabel: Type.Optional(Type.String()),
                        fileUploadError: Type.Optional(Type.String()),
                        fileUploadSizeError: Type.Optional(Type.String()),
                        whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Type.Optional(
                  Type.Object({
                    enabled: Type.Optional(Type.Boolean()),
                    speed: Type.Optional(Type.Number()),
                    maxDelay: Type.Optional(Type.Number()),
                    delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
                    isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
                  }),
                ),
                metadata: Type.Optional(
                  Type.Object({
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    imageUrl: Type.Optional(Type.String()),
                    favIconUrl: Type.Optional(Type.String()),
                    customHeadCode: Type.Optional(Type.String()),
                    googleTagManagerId: Type.Optional(Type.String()),
                    allowIndexing: Type.Optional(Type.Boolean()),
                  }),
                ),
                whatsApp: Type.Optional(
                  Type.Object({
                    isEnabled: Type.Optional(Type.Boolean()),
                    startCondition: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Array(
                          Type.Object({
                            id: Type.String(),
                            comparisonOperator: Type.Optional(
                              Type.Union([
                                Type.Literal('Equal to'),
                                Type.Literal('Not equal'),
                                Type.Literal('Contains'),
                                Type.Literal('Does not contain'),
                                Type.Literal('Greater than'),
                                Type.Literal('Greater or equal to'),
                                Type.Literal('Less than'),
                                Type.Literal('Less or equal to'),
                                Type.Literal('Is set'),
                                Type.Literal('Is empty'),
                                Type.Literal('Starts with'),
                                Type.Literal('Ends with'),
                                Type.Literal('Matches regex'),
                                Type.Literal('Does not match regex'),
                              ]),
                            ),
                            value: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Type.Optional(
                      Type.Number({
                        minimum: 0.01,
                        maximum: 48,
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Type.Optional(
                      Type.String({ format: 'uri' }),
                    ),
                    isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
                    webhookForwardingEventTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('all'),
                          Type.Literal('errorStatuses'),
                          Type.Literal('marketingStatuses'),
                        ]),
                      ),
                    ),
                  }),
                ),
                publicShare: Type.Optional(
                  Type.Object({ isEnabled: Type.Optional(Type.Boolean()) }),
                ),
                security: Type.Optional(
                  Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
                ),
              }),
              icon: Type.Union([Type.String(), Type.Null()]),
              folderId: Type.Union([Type.String(), Type.Null()]),
              resultsTablePreferences: Type.Optional(
                Type.Union([
                  Type.Object({
                    columnsOrder: Type.Array(Type.String()),
                    columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
                      propertyNames: Type.String(),
                    }),
                    columnsWidth: Type.Record(Type.String(), Type.Number(), {
                      propertyNames: Type.String(),
                    }),
                  }),
                  Type.Null(),
                ]),
              ),
              selectedThemeTemplateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              workspaceId: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
            }),
            Type.Object({
              version: Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
              name: Type.String(),
              events: Type.Null(),
              groups: Type.Array(
                Type.Object({
                  id: Type.String(),
                  title: Type.String(),
                  graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
                  blocks: Type.Array(
                    Type.Union([
                      StartSchema,
                      Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      Type.Union([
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
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('choice input'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              content: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                              displayCondition: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isMultipleChoice: Type.Optional(Type.Boolean()),
                              buttonLabel: Type.Optional(Type.String()),
                              dynamicVariableId: Type.Optional(Type.String()),
                              isSearchable: Type.Optional(Type.Boolean()),
                              searchInputPlaceholder: Type.Optional(Type.String()),
                              areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('file input'),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isRequired: Type.Optional(Type.Boolean()),
                              isMultipleAllowed: Type.Optional(Type.Boolean()),
                              labels: Type.Optional(
                                Type.Object({
                                  placeholder: Type.Optional(Type.Any()),
                                  button: Type.Optional(Type.Any()),
                                  clear: Type.Optional(Type.Any()),
                                  skip: Type.Optional(Type.Any()),
                                  success: Type.Optional(Type.Any()),
                                }),
                              ),
                              allowedFileTypes: Type.Optional(
                                Type.Object({
                                  isEnabled: Type.Optional(Type.Any()),
                                  types: Type.Optional(Type.Any()),
                                }),
                              ),
                              capture: Type.Optional(
                                Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                              ),
                              sizeLimit: Type.Optional(Type.Number()),
                              visibility: Type.Optional(
                                Type.Union([
                                  Type.Literal('Auto'),
                                  Type.Literal('Public'),
                                  Type.Literal('Private'),
                                ]),
                              ),
                            }),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('picture choice input'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              pictureSrc: Type.Optional(Type.Any()),
                              title: Type.Optional(Type.Any()),
                              description: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                              displayCondition: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(
                            Type.Object({
                              variableId: Type.Optional(Type.String()),
                              isMultipleChoice: Type.Optional(Type.Boolean()),
                              isSearchable: Type.Optional(Type.Boolean()),
                              buttonLabel: Type.Optional(Type.String()),
                              searchInputPlaceholder: Type.Optional(Type.String()),
                              dynamicItems: Type.Optional(
                                Type.Object({
                                  isEnabled: Type.Optional(Type.Any()),
                                  titlesVariableId: Type.Optional(Type.Any()),
                                  descriptionsVariableId: Type.Optional(Type.Any()),
                                  pictureSrcsVariableId: Type.Optional(Type.Any()),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ]),
                      Type.Union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Condition'),
                          items: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              content: Type.Optional(Type.Any()),
                            }),
                          ),
                          options: Type.Optional(Type.Any()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('AB test'),
                          items: Type.Tuple([
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              path: Type.Optional(Type.Any()),
                            }),
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              blockId: Type.Optional(Type.Any()),
                              outgoingEdgeId: Type.Optional(Type.Any()),
                              path: Type.Optional(Type.Any()),
                            }),
                          ]),
                          options: Type.Optional(
                            Type.Object({
                              aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                            }),
                          ),
                        }),
                      ]),
                      Type.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Google Sheets'),
                          options: Type.Optional(
                            Type.Union([
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                referenceCell: Type.Optional(Type.Any()),
                                filter: Type.Optional(Type.Any()),
                                cellsToExtract: Type.Optional(Type.Any()),
                                totalRowsToExtract: Type.Optional(Type.Any()),
                              }),
                              InsertARowSchema,
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                                cellsToUpsert: Type.Optional(Type.Any()),
                                referenceCell: Type.Optional(Type.Any()),
                                filter: Type.Optional(Type.Any()),
                              }),
                              Type.Object({
                                credentialsId: Type.Optional(Type.Any()),
                                sheetId: Type.Optional(Type.Any()),
                                spreadsheetId: Type.Optional(Type.Any()),
                                action: Type.Optional(Type.Any()),
                              }),
                            ]),
                          ),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Make.com'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Pabbly'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Webhook', {
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          id: Type.String(),
                          outgoingEdgeId: Type.Optional(Type.String()),
                          type: Type.Literal('Zapier'),
                          options: Type.Optional(
                            Type.Object({
                              variablesForTest: Type.Optional(Type.Array(Type.Any())),
                              responseVariableMapping: Type.Optional(Type.Array(Type.Any())),
                              isCustomBody: Type.Optional(Type.Boolean()),
                              isExecutedOnClient: Type.Optional(Type.Boolean()),
                              webhook: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(Type.Any()),
                                  queryParams: Type.Optional(Type.Any()),
                                  headers: Type.Optional(Type.Any()),
                                  method: Type.Optional(Type.Any()),
                                  url: Type.Optional(Type.Any()),
                                  body: Type.Optional(Type.Any()),
                                }),
                              ),
                              timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                              proxyCredentialsId: Type.Optional(Type.String()),
                            }),
                          ),
                          webhookId: Type.Optional(Type.String()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: Type.Array(
                Type.Object({
                  id: Type.String(),
                  from: Type.Union([
                    Type.Object({
                      blockId: Type.String(),
                      itemId: Type.Optional(Type.String()),
                      pathId: Type.Optional(Type.String()),
                    }),
                    Type.Object({ eventId: Type.String() }),
                  ]),
                  to: Type.Object({
                    groupId: Type.String(),
                    blockId: Type.Optional(Type.String()),
                  }),
                }),
              ),
              variables: Type.Array(
                Type.Object({
                  id: Type.String(),
                  name: Type.String(),
                  isSessionVariable: Type.Optional(Type.Boolean()),
                  value: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.String(),
                        Type.Array(Type.Union([Type.String(), Type.Null()])),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
              theme: Type.Object({
                general: Type.Optional(
                  Type.Object({
                    font: Type.Optional(
                      Type.Union([
                        Type.String(),
                        Type.Union([
                          GoogleSchema,
                          Type.Object({
                            type: Type.Literal('Custom'),
                            family: Type.Optional(Type.String()),
                            css: Type.Optional(Type.String()),
                            url: Type.Optional(
                              Type.String({ description: 'Deprecated, use `css` instead' }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Type.Optional(
                      Type.Object({
                        type: Type.Optional(
                          Type.Union([
                            Type.Literal('Color'),
                            Type.Literal('Image'),
                            Type.Literal('None'),
                          ]),
                        ),
                        content: Type.Optional(Type.String()),
                      }),
                    ),
                    progressBar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        color: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        placement: Type.Optional(
                          Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                        ),
                        thickness: Type.Optional(Type.Number()),
                        position: Type.Optional(
                          Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                        ),
                      }),
                    ),
                  }),
                ),
                chat: Type.Optional(
                  Type.Object({
                    container: Type.Optional(
                      Type.Object({
                        maxWidth: Type.Optional(Type.String()),
                        maxHeight: Type.Optional(Type.String()),
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    guestAvatar: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    hostBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    buttons: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                      }),
                    ),
                    inputs: Type.Optional(
                      Type.Object({
                        backgroundColor: Type.Optional(Type.String()),
                        color: Type.Optional(Type.String()),
                        blur: Type.Optional(Type.Number()),
                        opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                        shadow: Type.Optional(
                          Type.Union([
                            Type.Literal('none'),
                            Type.Literal('sm'),
                            Type.Literal('md'),
                            Type.Literal('lg'),
                            Type.Literal('xl'),
                            Type.Literal('2xl'),
                          ]),
                        ),
                        border: Type.Optional(
                          Type.Object({
                            thickness: Type.Optional(Type.Number()),
                            color: Type.Optional(Type.String()),
                            roundeness: Type.Optional(
                              Type.Union([
                                Type.Literal('none'),
                                Type.Literal('medium'),
                                Type.Literal('large'),
                                Type.Literal('custom'),
                              ]),
                            ),
                            customRoundeness: Type.Optional(Type.Number()),
                            opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          }),
                        ),
                        placeholderColor: Type.Optional(Type.String()),
                      }),
                    ),
                    roundness: Type.Optional(
                      Type.Union(
                        [Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')],
                        { description: 'Deprecated, use `container.border.roundeness` instead' },
                      ),
                    ),
                    buttonsInput: Type.Optional(
                      Type.Object({
                        layout: Type.Optional(
                          Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                        ),
                      }),
                    ),
                  }),
                ),
                customCss: Type.Optional(Type.String()),
              }),
              settings: Type.Object({
                general: Type.Optional(
                  Type.Object({
                    isBrandingEnabled: Type.Optional(Type.Boolean()),
                    isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
                    isInputPrefillEnabled: Type.Optional(Type.Boolean()),
                    isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
                    isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
                    rememberUser: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        storage: Type.Optional(
                          Type.Union([Type.Literal('session'), Type.Literal('local')]),
                        ),
                      }),
                    ),
                    systemMessages: Type.Optional(
                      Type.Object({
                        invalidMessage: Type.Optional(Type.String()),
                        botClosed: Type.Optional(Type.String()),
                        networkErrorTitle: Type.Optional(Type.String()),
                        networkErrorMessage: Type.Optional(Type.String()),
                        popupBlockedTitle: Type.Optional(Type.String()),
                        popupBlockedDescription: Type.Optional(Type.String()),
                        popupBlockedButtonLabel: Type.Optional(Type.String()),
                        fileUploadError: Type.Optional(Type.String()),
                        fileUploadSizeError: Type.Optional(Type.String()),
                        whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Type.Optional(
                  Type.Object({
                    enabled: Type.Optional(Type.Boolean()),
                    speed: Type.Optional(Type.Number()),
                    maxDelay: Type.Optional(Type.Number()),
                    delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
                    isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
                  }),
                ),
                metadata: Type.Optional(
                  Type.Object({
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    imageUrl: Type.Optional(Type.String()),
                    favIconUrl: Type.Optional(Type.String()),
                    customHeadCode: Type.Optional(Type.String()),
                    googleTagManagerId: Type.Optional(Type.String()),
                    allowIndexing: Type.Optional(Type.Boolean()),
                  }),
                ),
                whatsApp: Type.Optional(
                  Type.Object({
                    isEnabled: Type.Optional(Type.Boolean()),
                    startCondition: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Array(
                          Type.Object({
                            id: Type.String(),
                            comparisonOperator: Type.Optional(
                              Type.Union([
                                Type.Literal('Equal to'),
                                Type.Literal('Not equal'),
                                Type.Literal('Contains'),
                                Type.Literal('Does not contain'),
                                Type.Literal('Greater than'),
                                Type.Literal('Greater or equal to'),
                                Type.Literal('Less than'),
                                Type.Literal('Less or equal to'),
                                Type.Literal('Is set'),
                                Type.Literal('Is empty'),
                                Type.Literal('Starts with'),
                                Type.Literal('Ends with'),
                                Type.Literal('Matches regex'),
                                Type.Literal('Does not match regex'),
                              ]),
                            ),
                            value: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Type.Optional(
                      Type.Number({
                        minimum: 0.01,
                        maximum: 48,
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Type.Optional(
                      Type.String({ format: 'uri' }),
                    ),
                    isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
                    webhookForwardingEventTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('all'),
                          Type.Literal('errorStatuses'),
                          Type.Literal('marketingStatuses'),
                        ]),
                      ),
                    ),
                  }),
                ),
                publicShare: Type.Optional(
                  Type.Object({ isEnabled: Type.Optional(Type.Boolean()) }),
                ),
                security: Type.Optional(
                  Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
                ),
              }),
              icon: Type.Union([Type.String(), Type.Null()]),
              folderId: Type.Union([Type.String(), Type.Null()]),
              resultsTablePreferences: Type.Optional(
                Type.Union([
                  Type.Object({
                    columnsOrder: Type.Array(Type.String()),
                    columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
                      propertyNames: Type.String(),
                    }),
                    columnsWidth: Type.Record(Type.String(), Type.Number(), {
                      propertyNames: Type.String(),
                    }),
                  }),
                  Type.Null(),
                ]),
              ),
              selectedThemeTemplateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              workspaceId: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
            }),
          ]),
        ),
        templateSlug: Type.Optional(Type.String()),
        folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fromTemplate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks',
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    tbValidator('param', Type.Object({ typebotId: Type.String(), blockId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    tbValidator('param', Type.Object({ typebotId: Type.String(), blockId: Type.String() })),
    tbValidator('json', Type.Object({ url: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    tbValidator('param', Type.Object({ typebotId: Type.String(), blockId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '50',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('today'),
              Type.Literal('last7Days'),
              Type.Literal('last30Days'),
              Type.Literal('monthToDate'),
              Type.Literal('lastMonth'),
              Type.Literal('yearToDate'),
              Type.Literal('allTime'),
            ],
            { default: 'last7Days' },
          ),
        ),
        timeZone: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/typebots/:typebotId/results',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resultIds: Type.Optional(
          Type.String({
            description:
              'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
        resultId: Type.String({
          description:
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/transcript',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
        resultId: Type.String({
          description:
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/logs',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
        resultId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/themeTemplates',
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    tbValidator('param', Type.Object({ themeTemplateId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        workspaceId: Type.String(),
        name: Type.String(),
        theme: Type.Object({
          general: Type.Optional(
            Type.Object({
              font: Type.Optional(
                Type.Union([
                  Type.String(),
                  Type.Union([
                    GoogleSchema,
                    Type.Object({
                      type: Type.Literal('Custom'),
                      family: Type.Optional(Type.String()),
                      css: Type.Optional(Type.String()),
                      url: Type.Optional(
                        Type.String({ description: 'Deprecated, use `css` instead' }),
                      ),
                    }),
                  ]),
                ]),
              ),
              background: Type.Optional(
                Type.Object({
                  type: Type.Optional(
                    Type.Union([
                      Type.Literal('Color'),
                      Type.Literal('Image'),
                      Type.Literal('None'),
                    ]),
                  ),
                  content: Type.Optional(Type.String()),
                }),
              ),
              progressBar: Type.Optional(
                Type.Object({
                  isEnabled: Type.Optional(Type.Boolean()),
                  color: Type.Optional(Type.String()),
                  backgroundColor: Type.Optional(Type.String()),
                  placement: Type.Optional(
                    Type.Union([Type.Literal('Top'), Type.Literal('Bottom')]),
                  ),
                  thickness: Type.Optional(Type.Number()),
                  position: Type.Optional(
                    Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
                  ),
                }),
              ),
            }),
          ),
          chat: Type.Optional(
            Type.Object({
              container: Type.Optional(
                Type.Object({
                  maxWidth: Type.Optional(Type.String()),
                  maxHeight: Type.Optional(Type.String()),
                  backgroundColor: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  blur: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  shadow: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('sm'),
                      Type.Literal('md'),
                      Type.Literal('lg'),
                      Type.Literal('xl'),
                      Type.Literal('2xl'),
                    ]),
                  ),
                  border: Type.Optional(
                    Type.Object({
                      thickness: Type.Optional(Type.Number()),
                      color: Type.Optional(Type.String()),
                      roundeness: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('medium'),
                          Type.Literal('large'),
                          Type.Literal('custom'),
                        ]),
                      ),
                      customRoundeness: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              hostAvatar: Type.Optional(
                Type.Object({
                  isEnabled: Type.Optional(Type.Boolean()),
                  url: Type.Optional(Type.String()),
                }),
              ),
              guestAvatar: Type.Optional(
                Type.Object({
                  isEnabled: Type.Optional(Type.Boolean()),
                  url: Type.Optional(Type.String()),
                }),
              ),
              hostBubbles: Type.Optional(
                Type.Object({
                  backgroundColor: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  blur: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  shadow: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('sm'),
                      Type.Literal('md'),
                      Type.Literal('lg'),
                      Type.Literal('xl'),
                      Type.Literal('2xl'),
                    ]),
                  ),
                  border: Type.Optional(
                    Type.Object({
                      thickness: Type.Optional(Type.Number()),
                      color: Type.Optional(Type.String()),
                      roundeness: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('medium'),
                          Type.Literal('large'),
                          Type.Literal('custom'),
                        ]),
                      ),
                      customRoundeness: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              guestBubbles: Type.Optional(
                Type.Object({
                  backgroundColor: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  blur: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  shadow: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('sm'),
                      Type.Literal('md'),
                      Type.Literal('lg'),
                      Type.Literal('xl'),
                      Type.Literal('2xl'),
                    ]),
                  ),
                  border: Type.Optional(
                    Type.Object({
                      thickness: Type.Optional(Type.Number()),
                      color: Type.Optional(Type.String()),
                      roundeness: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('medium'),
                          Type.Literal('large'),
                          Type.Literal('custom'),
                        ]),
                      ),
                      customRoundeness: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              buttons: Type.Optional(
                Type.Object({
                  backgroundColor: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  blur: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  shadow: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('sm'),
                      Type.Literal('md'),
                      Type.Literal('lg'),
                      Type.Literal('xl'),
                      Type.Literal('2xl'),
                    ]),
                  ),
                  border: Type.Optional(
                    Type.Object({
                      thickness: Type.Optional(Type.Number()),
                      color: Type.Optional(Type.String()),
                      roundeness: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('medium'),
                          Type.Literal('large'),
                          Type.Literal('custom'),
                        ]),
                      ),
                      customRoundeness: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                }),
              ),
              inputs: Type.Optional(
                Type.Object({
                  backgroundColor: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  blur: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                  shadow: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('sm'),
                      Type.Literal('md'),
                      Type.Literal('lg'),
                      Type.Literal('xl'),
                      Type.Literal('2xl'),
                    ]),
                  ),
                  border: Type.Optional(
                    Type.Object({
                      thickness: Type.Optional(Type.Number()),
                      color: Type.Optional(Type.String()),
                      roundeness: Type.Optional(
                        Type.Union([
                          Type.Literal('none'),
                          Type.Literal('medium'),
                          Type.Literal('large'),
                          Type.Literal('custom'),
                        ]),
                      ),
                      customRoundeness: Type.Optional(Type.Number()),
                      opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    }),
                  ),
                  placeholderColor: Type.Optional(Type.String()),
                }),
              ),
              roundness: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
                  description: 'Deprecated, use `container.border.roundeness` instead',
                }),
              ),
              buttonsInput: Type.Optional(
                Type.Object({
                  layout: Type.Optional(
                    Type.Union([Type.Literal('wrap'), Type.Literal('vertical')]),
                  ),
                }),
              ),
            }),
          ),
          customCss: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/themeTemplates/:themeTemplateId',
    tbValidator('param', Type.Object({ themeTemplateId: Type.String() })),
    tbValidator('json', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains',
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/custom-domains',
    tbValidator('json', Type.Object({ workspaceId: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    tbValidator(
      'query',
      Type.Object({ 'hub.challenge': Type.String(), 'hub.verify_token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    tbValidator('header', Type.Object({ 'x-hub-signature-256': Type.Optional(Type.String()) })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    tbValidator('param', Type.Object({ typebotId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        to: Type.String({ minLength: 1 }),
        startFrom: Type.Optional(
          Type.Union([
            Type.Object({ type: Type.Literal('group'), groupId: Type.String() }),
            Type.Object({ type: Type.Literal('event'), eventId: Type.String() }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    tbValidator('param', Type.Object({ folderId: Type.String() })),
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    tbValidator('param', Type.Object({ folderId: Type.String() })),
    tbValidator('json', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    tbValidator('param', Type.Object({ folderId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        workspaceId: Type.String(),
        folder: Type.Object({
          name: Type.Optional(Type.String()),
          parentFolderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders',
    tbValidator(
      'query',
      Type.Object({ workspaceId: Type.String(), parentFolderId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(Type.String({ pattern: '^[0-9a-z]+$' })),
        folderName: Type.Optional(Type.String()),
        workspaceId: Type.String(),
        parentFolderId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/me',
    tbValidator(
      'json',
      Type.Object({
        updates: Type.Object({
          onboardingCategories: Type.Optional(Type.Array(Type.String())),
          displayedInAppNotifications: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Boolean(), { propertyNames: Type.String() }),
              Type.Null(),
            ]),
          ),
          groupTitlesAutoGeneration: Type.Optional(
            Type.Union([
              Type.Object({
                isEnabled: Type.Optional(Type.Boolean()),
                provider: Type.Optional(Type.String()),
                credentialsId: Type.Optional(Type.String()),
                model: Type.Optional(Type.String()),
                prompt: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          company: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          graphNavigation: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('MOUSE'), Type.Literal('TRACKPAD')]),
              Type.Null(),
            ]),
          ),
          preferredAppAppearance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          preferredLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          referral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me/api-tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/me/api-tokens',
    tbValidator('json', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The session ID you got from the [startChat](./start-chat) response.',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Object({
                type: Type.Literal('text'),
                text: Type.String(),
                metadata: Type.Optional(Type.Object({ replyId: Type.Optional(Type.String()) })),
                attachedFileUrls: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Type.Object(
                { type: Type.Literal('audio'), url: Type.String() },
                {
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                },
              ),
              Type.Object({ type: Type.Literal('command'), command: Type.String() }),
            ]),
            Type.Null(),
          ]),
        ),
        textBubbleContentFormat: Type.Optional(
          Type.Union([Type.Literal('richText'), Type.Literal('markdown')], { default: 'richText' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/preview/startChat',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String({
          description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionId: Type.Optional(
          Type.String({
            description:
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
          }),
        ),
        startFrom: Type.Optional(
          Type.Union([
            Type.Object({ type: Type.Literal('group'), groupId: Type.String() }),
            Type.Object({ type: Type.Literal('event'), eventId: Type.String() }),
          ]),
        ),
        message: Type.Optional(
          Type.Union(
            [
              Type.Object({
                type: Type.Literal('text'),
                text: Type.String(),
                metadata: Type.Optional(Type.Object({ replyId: Type.Optional(Type.String()) })),
                attachedFileUrls: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Type.Object(
                { type: Type.Literal('audio'), url: Type.String() },
                {
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                },
              ),
              Type.Object({ type: Type.Literal('command'), command: Type.String() }),
            ],
            {
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            },
          ),
        ),
        isStreamEnabled: Type.Optional(
          Type.Boolean({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
            default: false,
          }),
        ),
        isOnlyRegistering: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
            default: false,
          }),
        ),
        prefilledVariables: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            propertyNames: Type.String(),
            description:
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
          }),
        ),
        isProgressBarEnabled: Type.Optional(
          Type.Boolean({
            description: 'Override whether progress tracking is enabled for this preview session.',
          }),
        ),
        textBubbleContentFormat: Type.Optional(
          Type.Union([Type.Literal('richText'), Type.Literal('markdown')], { default: 'richText' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:templateSlug/preview/startChat',
    tbValidator('param', Type.Object({ templateSlug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        sessionId: Type.Optional(
          Type.String({
            description:
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
          }),
        ),
        startFrom: Type.Optional(
          Type.Union([
            Type.Object({ type: Type.Literal('group'), groupId: Type.String() }),
            Type.Object({ type: Type.Literal('event'), eventId: Type.String() }),
          ]),
        ),
        message: Type.Optional(
          Type.Union(
            [
              Type.Object({
                type: Type.Literal('text'),
                text: Type.String(),
                metadata: Type.Optional(Type.Object({ replyId: Type.Optional(Type.String()) })),
                attachedFileUrls: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Type.Object(
                { type: Type.Literal('audio'), url: Type.String() },
                {
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                },
              ),
              Type.Object({ type: Type.Literal('command'), command: Type.String() }),
            ],
            {
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            },
          ),
        ),
        isStreamEnabled: Type.Optional(
          Type.Boolean({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
            default: false,
          }),
        ),
        isOnlyRegistering: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
            default: false,
          }),
        ),
        prefilledVariables: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            propertyNames: Type.String(),
            description:
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
          }),
        ),
        textBubbleContentFormat: Type.Optional(
          Type.Union([Type.Literal('richText'), Type.Literal('markdown')], { default: 'richText' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/usage',
    tbValidator(
      'query',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/invoices',
    tbValidator(
      'query',
      Type.Object({
        workspaceId: Type.String({
          description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
