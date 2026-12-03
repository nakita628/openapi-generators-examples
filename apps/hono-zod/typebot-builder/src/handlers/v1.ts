import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    sValidator('param', z.object({ typebotId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ typebotId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ workspaceId: z.string().min(1), spaceId: z.string().min(1) })),
    sValidator(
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
  .get('/v1/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces',
    sValidator('json', z.object({ icon: z.string().exactOptional(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .meta({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
      }),
    ),
    sValidator(
      'json',
      z.object({ name: z.string().exactOptional(), icon: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    sValidator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    sValidator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    sValidator('json', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    sValidator('param', z.object({ typebotId: z.string(), blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/results',
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/v1/themeTemplates', sValidator('query', z.object({ workspaceId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    sValidator('param', z.object({ themeTemplateId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ themeTemplateId: z.string() })),
    sValidator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    sValidator('param', z.object({ typebotId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/custom-domains', sValidator('query', z.object({ workspaceId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/custom-domains',
    sValidator('json', z.object({ workspaceId: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/custom-domains/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom-domains/:name/verify',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    sValidator('query', z.object({ 'hub.challenge': z.string(), 'hub.verify_token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    sValidator('header', z.object({ 'x-hub-signature-256': z.string().exactOptional() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    sValidator('param', z.object({ typebotId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ folderId: z.string() })),
    sValidator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string() })),
    sValidator('json', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string() })),
    sValidator(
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
    sValidator(
      'query',
      z.object({ workspaceId: z.string(), parentFolderId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator(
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
    sValidator(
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
  .get('/v1/users/me/api-tokens', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/me/api-tokens', sValidator('json', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    sValidator(
      'param',
      z.object({
        sessionId: z
          .string()
          .meta({
            description: 'The session ID you got from the [startChat](./start-chat) response.',
          }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        typebotId: z
          .string()
          .meta({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ templateSlug: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
