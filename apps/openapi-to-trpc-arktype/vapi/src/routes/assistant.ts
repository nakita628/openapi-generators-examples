import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalysisPlanSchema,
  AnthropicBedrockModelSchema,
  AnthropicModelSchema,
  AnyscaleModelSchema,
  ArtifactPlanSchema,
  AssemblyAITranscriberSchema,
  AssistantSaveResponseSchema,
  AssistantSchema,
  AzureSpeechTranscriberSchema,
  AzureVoiceSchema,
  BackgroundSpeechDenoisingPlanSchema,
  CallHookAssistantSpeechInterruptedSchema,
  CallHookCallEndingSchema,
  CallHookCustomerSpeechInterruptedSchema,
  CallHookCustomerSpeechTimeoutSchema,
  CartesiaTranscriberSchema,
  CartesiaVoiceSchema,
  CerebrasModelSchema,
  CompliancePlanSchema,
  CreateAnthropicBedrockCredentialDTOSchema,
  CreateAnthropicCredentialDTOSchema,
  CreateAnyscaleCredentialDTOSchema,
  CreateAssemblyAICredentialDTOSchema,
  CreateAssistantDTOSchema,
  CreateAzureCredentialDTOSchema,
  CreateAzureOpenAICredentialDTOSchema,
  CreateByoSipTrunkCredentialDTOSchema,
  CreateCartesiaCredentialDTOSchema,
  CreateCerebrasCredentialDTOSchema,
  CreateCloudflareCredentialDTOSchema,
  CreateCustomCredentialDTOSchema,
  CreateCustomLLMCredentialDTOSchema,
  CreateDeepInfraCredentialDTOSchema,
  CreateDeepSeekCredentialDTOSchema,
  CreateDeepgramCredentialDTOSchema,
  CreateElevenLabsCredentialDTOSchema,
  CreateEmailCredentialDTOSchema,
  CreateGcpCredentialDTOSchema,
  CreateGladiaCredentialDTOSchema,
  CreateGoHighLevelCredentialDTOSchema,
  CreateGoHighLevelMCPCredentialDTOSchema,
  CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema,
  CreateGoogleCalendarOAuth2ClientCredentialDTOSchema,
  CreateGoogleCredentialDTOSchema,
  CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema,
  CreateGroqCredentialDTOSchema,
  CreateHumeCredentialDTOSchema,
  CreateInflectionAICredentialDTOSchema,
  CreateInworldCredentialDTOSchema,
  CreateLangfuseCredentialDTOSchema,
  CreateLmntCredentialDTOSchema,
  CreateMakeCredentialDTOSchema,
  CreateMicrosoftCredentialDTOSchema,
  CreateMinimaxCredentialDTOSchema,
  CreateMistralCredentialDTOSchema,
  CreateNeuphonicCredentialDTOSchema,
  CreateOpenAICredentialDTOSchema,
  CreateOpenRouterCredentialDTOSchema,
  CreatePerplexityAICredentialDTOSchema,
  CreatePlayHTCredentialDTOSchema,
  CreateReson8CredentialDTOSchema,
  CreateRimeAICredentialDTOSchema,
  CreateRunpodCredentialDTOSchema,
  CreateS3CompatibleCredentialDTOSchema,
  CreateS3CredentialDTOSchema,
  CreateSlackOAuth2AuthorizationCredentialDTOSchema,
  CreateSlackWebhookCredentialDTOSchema,
  CreateSmallestAICredentialDTOSchema,
  CreateSonioxCredentialDTOSchema,
  CreateSpeechmaticsCredentialDTOSchema,
  CreateSupabaseCredentialDTOSchema,
  CreateTavusCredentialDTOSchema,
  CreateTogetherAICredentialDTOSchema,
  CreateTwilioCredentialDTOSchema,
  CreateVonageCredentialDTOSchema,
  CreateWebhookCredentialDTOSchema,
  CreateWellSaidCredentialDTOSchema,
  CreateXAiCredentialDTOSchema,
  CustomLLMModelSchema,
  CustomTranscriberSchema,
  CustomVoiceSchema,
  DeepInfraModelSchema,
  DeepSeekModelSchema,
  DeepgramTranscriberSchema,
  DeepgramVoiceSchema,
  ElevenLabsTranscriberSchema,
  ElevenLabsVoiceSchema,
  GladiaTranscriberSchema,
  GoogleModelSchema,
  GoogleTranscriberSchema,
  GoogleVoicemailDetectionPlanSchema,
  GroqModelSchema,
  HumeVoiceSchema,
  InflectionAIModelSchema,
  InworldVoiceSchema,
  KeypadInputPlanSchema,
  LMNTVoiceSchema,
  LangfuseObservabilityPlanSchema,
  MicrosoftVoiceSchema,
  MinimaxLLMModelSchema,
  MinimaxVoiceSchema,
  MonitorPlanSchema,
  NeuphonicVoiceSchema,
  OpenAIModelSchema,
  OpenAITranscriberSchema,
  OpenAIVoiceSchema,
  OpenAIVoicemailDetectionPlanSchema,
  OpenRouterModelSchema,
  PerplexityAIModelSchema,
  PlayHTVoiceSchema,
  Reson8TranscriberSchema,
  RimeAIVoiceSchema,
  ServerSchema,
  SesameVoiceSchema,
  SessionCreatedHookSchema,
  SmallestAIVoiceSchema,
  SonioxTranscriberSchema,
  SpeechmaticsTranscriberSchema,
  StartSpeakingPlanSchema,
  StopSpeakingPlanSchema,
  TalkscriberTranscriberSchema,
  TogetherAIModelSchema,
  TransportConfigurationTwilioSchema,
  TwilioVoicemailDetectionPlanSchema,
  VapiModelSchema,
  VapiTranscriberSchema,
  VapiVoiceSchema,
  VapiVoicemailDetectionPlanSchema,
  WellSaidVoiceSchema,
  XaiModelSchema,
  XaiTranscriberSchema,
  XaiVoiceSchema,
} from '../components'

const t = initTRPC.create()

export const assistantRouter = t.router({
  getAssistant: t.procedure
    .input(
      type({
        'limit?': 'number >= 0 & number <= 1000',
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(AssistantSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistant: t.procedure
    .input(CreateAssistantDTOSchema)
    .output(AssistantSaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssistantId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AssistantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssistantId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AssistantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssistantId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'transcriber?': type(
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
                                  type(AssemblyAITranscriberSchema).or(
                                    AzureSpeechTranscriberSchema,
                                  ),
                                ).or(CustomTranscriberSchema),
                              ).or(DeepgramTranscriberSchema),
                            ).or(ElevenLabsTranscriberSchema),
                          ).or(GladiaTranscriberSchema),
                        ).or(GoogleTranscriberSchema),
                      ).or(SpeechmaticsTranscriberSchema),
                    ).or(TalkscriberTranscriberSchema),
                  ).or(OpenAITranscriberSchema),
                ).or(CartesiaTranscriberSchema),
              ).or(SonioxTranscriberSchema),
            ).or(XaiTranscriberSchema),
          ).or(Reson8TranscriberSchema),
        )
          .or(VapiTranscriberSchema)
          .describe("These are the options for the assistant's transcriber."),
        'model?': type(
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
                                      type(AnthropicModelSchema).or(AnthropicBedrockModelSchema),
                                    ).or(AnyscaleModelSchema),
                                  ).or(CerebrasModelSchema),
                                ).or(CustomLLMModelSchema),
                              ).or(DeepInfraModelSchema),
                            ).or(DeepSeekModelSchema),
                          ).or(GoogleModelSchema),
                        ).or(GroqModelSchema),
                      ).or(InflectionAIModelSchema),
                    ).or(MinimaxLLMModelSchema),
                  ).or(OpenAIModelSchema),
                ).or(OpenRouterModelSchema),
              ).or(PerplexityAIModelSchema),
            ).or(TogetherAIModelSchema),
          ).or(XaiModelSchema),
        )
          .or(VapiModelSchema)
          .describe("These are the options for the assistant's LLM."),
        'voice?': type(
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
                                        type(type(AzureVoiceSchema).or(CartesiaVoiceSchema)).or(
                                          CustomVoiceSchema,
                                        ),
                                      ).or(DeepgramVoiceSchema),
                                    ).or(ElevenLabsVoiceSchema),
                                  ).or(HumeVoiceSchema),
                                ).or(LMNTVoiceSchema),
                              ).or(NeuphonicVoiceSchema),
                            ).or(OpenAIVoiceSchema),
                          ).or(PlayHTVoiceSchema),
                        ).or(WellSaidVoiceSchema),
                      ).or(RimeAIVoiceSchema),
                    ).or(SmallestAIVoiceSchema),
                  ).or(VapiVoiceSchema),
                ).or(SesameVoiceSchema),
              ).or(InworldVoiceSchema),
            ).or(MinimaxVoiceSchema),
          ).or(XaiVoiceSchema),
        )
          .or(MicrosoftVoiceSchema)
          .describe("These are the options for the assistant's voice."),
        'firstMessage?': type('string').describe(
          'This is the first message that the assistant will say. This can also be a URL to a containerized audio file (mp3, wav, etc.).\n\nIf unspecified, assistant will wait for user to speak and use the model to respond once they speak.',
        ),
        'firstMessageInterruptionsEnabled?': 'boolean',
        'firstMessageMode?': type(
          "'assistant-speaks-first' | 'assistant-speaks-first-with-model-generated-message' | 'assistant-waits-for-user'",
        ).describe(
          "This is the mode for the first message. Default is 'assistant-speaks-first'.\n\nUse:\n- 'assistant-speaks-first' to have the assistant speak first.\n- 'assistant-waits-for-user' to have the assistant wait for the user to speak first.\n- 'assistant-speaks-first-with-model-generated-message' to have the assistant speak first with a message generated by the model based on the conversation state. (`assistant.model.messages` at call start, `call.messages` at squad transfer points).\n\n@default 'assistant-speaks-first'",
        ),
        'voicemailDetection?': type(
          type(
            type(type("'off'").or(GoogleVoicemailDetectionPlanSchema)).or(
              OpenAIVoicemailDetectionPlanSchema,
            ),
          ).or(TwilioVoicemailDetectionPlanSchema),
        )
          .or(VapiVoicemailDetectionPlanSchema)
          .describe(
            'These are the settings to configure or disable voicemail detection. Alternatively, voicemail detection can be configured using the model.tools=[VoicemailTool].\nBy default, voicemail detection is disabled.',
          ),
        'clientMessages?': type
          .enumerated(
            'conversation-update',
            'assistant.speechStarted',
            'function-call',
            'function-call-result',
            'hang',
            'language-changed',
            'metadata',
            'model-output',
            'speech-update',
            'status-update',
            'transcript',
            'tool-calls',
            'tool-calls-result',
            'tool.completed',
            'transfer-update',
            'user-interrupted',
            'voice-input',
            'workflow.node.started',
            'assistant.started',
            'guardrail-event',
          )
          .describe(
            'These are the messages that will be sent to your Client SDKs. Default is conversation-update,function-call,hang,model-output,speech-update,status-update,transfer-update,transcript,tool-calls,user-interrupted,voice-input,workflow.node.started,assistant.started. You can check the shape of the messages in ClientMessage schema.',
          ),
        'serverMessages?': type
          .enumerated(
            'assistant.started',
            'assistant.speechStarted',
            'conversation-update',
            'end-of-call-report',
            'function-call',
            'hang',
            'language-changed',
            'language-change-detected',
            'model-output',
            'phone-call-control',
            'speech-update',
            'status-update',
            'transcript',
            'transcript[transcriptType="final"]',
            'tool-calls',
            'transfer-destination-request',
            'handoff-destination-request',
            'transfer-update',
            'user-interrupted',
            'voice-input',
            'chat.created',
            'chat.deleted',
            'session.created',
            'session.updated',
            'session.deleted',
            'call.deleted',
            'call.delete.failed',
            'call.artifact.upload',
          )
          .describe(
            'These are the messages that will be sent to your Server URL. Default is conversation-update,end-of-call-report,function-call,hang,speech-update,status-update,tool-calls,transfer-destination-request,handoff-destination-request,user-interrupted,assistant.started. You can check the shape of the messages in ServerMessage schema.',
          ),
        'maxDurationSeconds?': type('number >= 10 & number <= 43200').describe(
          'This is the maximum number of seconds that the call will last. When the call reaches this duration, it will be ended.\n\n@default 600 (10 minutes)',
        ),
        'backgroundSound?': type(
          "'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string.url",
        ).describe(
          "This is the background sound in the call. Default for phone calls is 'office' and default for web calls is 'off'.\nBundled sounds: 'office', 'white-noise', 'city', 'crowd' and 'farm'. GPT Live assistants don't play 'office'.\nYou can also provide a custom sound by providing a URL to an audio file.",
        ),
        'modelOutputInMessagesEnabled?': type('boolean').describe(
          "This determines whether the model's output is used in conversation history rather than the transcription of assistant's speech.\n\n@default false",
        ),
        'transportConfigurations?': type(TransportConfigurationTwilioSchema)
          .array()
          .describe(
            "These are the configurations to be passed to the transport providers of assistant's calls, like Twilio. You can store multiple configurations for different transport providers. For a call, only the configuration matching the call transport provider is used.",
          ),
        'observabilityPlan?': LangfuseObservabilityPlanSchema.describe(
          "This is the plan for observability of assistant's calls.\n\nCurrently, only Langfuse is supported.",
        ),
        'credentials?': type(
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
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            type(
                                                                                                                              CreateAnthropicCredentialDTOSchema,
                                                                                                                            ).and(
                                                                                                                              {
                                                                                                                                provider:
                                                                                                                                  "'anthropic'",
                                                                                                                              },
                                                                                                                            ),
                                                                                                                          ).or(
                                                                                                                            type(
                                                                                                                              CreateAnthropicBedrockCredentialDTOSchema,
                                                                                                                            ).and(
                                                                                                                              {
                                                                                                                                provider:
                                                                                                                                  "'anthropic-bedrock'",
                                                                                                                              },
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          type(
                                                                                                                            CreateAnyscaleCredentialDTOSchema,
                                                                                                                          ).and(
                                                                                                                            {
                                                                                                                              provider:
                                                                                                                                "'anyscale'",
                                                                                                                            },
                                                                                                                          ),
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          CreateAssemblyAICredentialDTOSchema,
                                                                                                                        ).and(
                                                                                                                          {
                                                                                                                            provider:
                                                                                                                              "'assembly-ai'",
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        CreateAzureCredentialDTOSchema,
                                                                                                                      ).and(
                                                                                                                        {
                                                                                                                          provider:
                                                                                                                            "'azure'",
                                                                                                                        },
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      CreateAzureOpenAICredentialDTOSchema,
                                                                                                                    ).and(
                                                                                                                      {
                                                                                                                        provider:
                                                                                                                          "'azure-openai'",
                                                                                                                      },
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    CreateByoSipTrunkCredentialDTOSchema,
                                                                                                                  ).and(
                                                                                                                    {
                                                                                                                      provider:
                                                                                                                        "'byo-sip-trunk'",
                                                                                                                    },
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  CreateCartesiaCredentialDTOSchema,
                                                                                                                ).and(
                                                                                                                  {
                                                                                                                    provider:
                                                                                                                      "'cartesia'",
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                CreateCerebrasCredentialDTOSchema,
                                                                                                              ).and(
                                                                                                                {
                                                                                                                  provider:
                                                                                                                    "'cerebras'",
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              CreateCloudflareCredentialDTOSchema,
                                                                                                            ).and(
                                                                                                              {
                                                                                                                provider:
                                                                                                                  "'cloudflare'",
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            CreateCustomLLMCredentialDTOSchema,
                                                                                                          ).and(
                                                                                                            {
                                                                                                              provider:
                                                                                                                "'custom-llm'",
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          CreateDeepgramCredentialDTOSchema,
                                                                                                        ).and(
                                                                                                          {
                                                                                                            provider:
                                                                                                              "'deepgram'",
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        CreateDeepInfraCredentialDTOSchema,
                                                                                                      ).and(
                                                                                                        {
                                                                                                          provider:
                                                                                                            "'deepinfra'",
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      CreateDeepSeekCredentialDTOSchema,
                                                                                                    ).and(
                                                                                                      {
                                                                                                        provider:
                                                                                                          "'deep-seek'",
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    CreateElevenLabsCredentialDTOSchema,
                                                                                                  ).and(
                                                                                                    {
                                                                                                      provider:
                                                                                                        "'11labs'",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  CreateGcpCredentialDTOSchema,
                                                                                                ).and(
                                                                                                  {
                                                                                                    provider:
                                                                                                      "'gcp'",
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type(
                                                                                                CreateGladiaCredentialDTOSchema,
                                                                                              ).and(
                                                                                                {
                                                                                                  provider:
                                                                                                    "'gladia'",
                                                                                                },
                                                                                              ),
                                                                                            ),
                                                                                          ).or(
                                                                                            type(
                                                                                              CreateGoHighLevelCredentialDTOSchema,
                                                                                            ).and({
                                                                                              provider:
                                                                                                "'gohighlevel'",
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type(
                                                                                            CreateGoogleCredentialDTOSchema,
                                                                                          ).and({
                                                                                            provider:
                                                                                              "'google'",
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type(
                                                                                          CreateGroqCredentialDTOSchema,
                                                                                        ).and({
                                                                                          provider:
                                                                                            "'groq'",
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type(
                                                                                        CreateHumeCredentialDTOSchema,
                                                                                      ).and({
                                                                                        provider:
                                                                                          "'hume'",
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type(
                                                                                      CreateInflectionAICredentialDTOSchema,
                                                                                    ).and({
                                                                                      provider:
                                                                                        "'inflection-ai'",
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type(
                                                                                    CreateLangfuseCredentialDTOSchema,
                                                                                  ).and({
                                                                                    provider:
                                                                                      "'langfuse'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type(
                                                                                  CreateLmntCredentialDTOSchema,
                                                                                ).and({
                                                                                  provider:
                                                                                    "'lmnt'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type(
                                                                                CreateMakeCredentialDTOSchema,
                                                                              ).and({
                                                                                provider: "'make'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type(
                                                                              CreateMistralCredentialDTOSchema,
                                                                            ).and({
                                                                              provider: "'mistral'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type(
                                                                            CreateNeuphonicCredentialDTOSchema,
                                                                          ).and({
                                                                            provider: "'neuphonic'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type(
                                                                          CreateOpenAICredentialDTOSchema,
                                                                        ).and({
                                                                          provider: "'openai'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type(
                                                                        CreateOpenRouterCredentialDTOSchema,
                                                                      ).and({
                                                                        provider: "'openrouter'",
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type(
                                                                      CreatePerplexityAICredentialDTOSchema,
                                                                    ).and({
                                                                      provider: "'perplexity-ai'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type(
                                                                    CreatePlayHTCredentialDTOSchema,
                                                                  ).and({ provider: "'playht'" }),
                                                                ),
                                                              ).or(
                                                                type(
                                                                  CreateRimeAICredentialDTOSchema,
                                                                ).and({ provider: "'rime-ai'" }),
                                                              ),
                                                            ).or(
                                                              type(
                                                                CreateRunpodCredentialDTOSchema,
                                                              ).and({ provider: "'runpod'" }),
                                                            ),
                                                          ).or(
                                                            type(CreateS3CredentialDTOSchema).and({
                                                              provider: "'s3'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type(
                                                            CreateS3CompatibleCredentialDTOSchema,
                                                          ).and({ provider: "'s3-compatible'" }),
                                                        ),
                                                      ).or(
                                                        type(
                                                          CreateSmallestAICredentialDTOSchema,
                                                        ).and({ provider: "'smallest-ai'" }),
                                                      ),
                                                    ).or(
                                                      type(
                                                        CreateSpeechmaticsCredentialDTOSchema,
                                                      ).and({ provider: "'speechmatics'" }),
                                                    ),
                                                  ).or(
                                                    type(CreateSonioxCredentialDTOSchema).and({
                                                      provider: "'soniox'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(CreateReson8CredentialDTOSchema).and({
                                                    provider: "'reson8'",
                                                  }),
                                                ),
                                              ).or(
                                                type(CreateSupabaseCredentialDTOSchema).and({
                                                  provider: "'supabase'",
                                                }),
                                              ),
                                            ).or(
                                              type(CreateTavusCredentialDTOSchema).and({
                                                provider: "'tavus'",
                                              }),
                                            ),
                                          ).or(
                                            type(CreateTogetherAICredentialDTOSchema).and({
                                              provider: "'together-ai'",
                                            }),
                                          ),
                                        ).or(
                                          type(CreateTwilioCredentialDTOSchema).and({
                                            provider: "'twilio'",
                                          }),
                                        ),
                                      ).or(
                                        type(CreateVonageCredentialDTOSchema).and({
                                          provider: "'vonage'",
                                        }),
                                      ),
                                    ).or(
                                      type(CreateWebhookCredentialDTOSchema).and({
                                        provider: "'webhook'",
                                      }),
                                    ),
                                  ).or(
                                    type(CreateCustomCredentialDTOSchema).and({
                                      provider: "'custom-credential'",
                                    }),
                                  ),
                                ).or(type(CreateXAiCredentialDTOSchema).and({ provider: "'xai'" })),
                              ).or(
                                type(CreateMicrosoftCredentialDTOSchema).and({
                                  provider: "'microsoft'",
                                }),
                              ),
                            ).or(
                              type(CreateGoogleCalendarOAuth2ClientCredentialDTOSchema).and({
                                provider: "'google.calendar.oauth2-client'",
                              }),
                            ),
                          ).or(
                            type(CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema).and({
                              provider: "'google.calendar.oauth2-authorization'",
                            }),
                          ),
                        ).or(
                          type(CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema).and({
                            provider: "'google.sheets.oauth2-authorization'",
                          }),
                        ),
                      ).or(
                        type(CreateSlackOAuth2AuthorizationCredentialDTOSchema).and({
                          provider: "'slack.oauth2-authorization'",
                        }),
                      ),
                    ).or(
                      type(CreateGoHighLevelMCPCredentialDTOSchema).and({
                        provider: "'ghl.oauth2-authorization'",
                      }),
                    ),
                  ).or(type(CreateInworldCredentialDTOSchema).and({ provider: "'inworld'" })),
                ).or(type(CreateMinimaxCredentialDTOSchema).and({ provider: "'minimax'" })),
              ).or(type(CreateWellSaidCredentialDTOSchema).and({ provider: "'wellsaid'" })),
            ).or(type(CreateEmailCredentialDTOSchema).and({ provider: "'email'" })),
          ).or(type(CreateSlackWebhookCredentialDTOSchema).and({ provider: "'slack-webhook'" })),
        )
          .array()
          .describe(
            'These are dynamic credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can supplement an additional credentials using this. Dynamic credentials override existing credentials.',
          ),
        'hooks?': type(
          type(
            type(
              type(type(CallHookCallEndingSchema).or(CallHookAssistantSpeechInterruptedSchema)).or(
                CallHookCustomerSpeechInterruptedSchema,
              ),
            ).or(CallHookCustomerSpeechTimeoutSchema),
          ).or(SessionCreatedHookSchema),
        )
          .array()
          .describe('This is a set of actions that will be performed on certain events.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'This is the name of the assistant.\n\nThis is required when you want to transfer between assistants in a call.',
          ),
        'voicemailMessage?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This is the message that the assistant will say if the call is forwarded to voicemail.\n\nIf unspecified, it will hang up.',
          ),
        'endCallMessage?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This is the message that the assistant will say if it ends the call.\n\nIf unspecified, it will hang up without saying anything.',
          ),
        'endCallPhrases?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        )
          .array()
          .describe(
            'This list contains phrases that, if spoken by the assistant, will trigger the call to be hung up. Case insensitive.',
          ),
        'compliancePlan?': CompliancePlanSchema,
        'metadata?': type({}).describe('This is for metadata you want to store on the assistant.'),
        'backgroundSpeechDenoisingPlan?': BackgroundSpeechDenoisingPlanSchema.describe(
          'This enables filtering of noise and background speech while the user is talking.\n\nFeatures:\n- Smart denoising using Krisp\n- Fourier denoising\n\nSmart denoising can be combined with or used independently of Fourier denoising.\n\nOrder of precedence:\n- Smart denoising\n- Fourier denoising',
        ),
        'analysisPlan?': AnalysisPlanSchema.describe(
          "This is the plan for analysis of assistant's calls. Stored in `call.analysis`.",
        ),
        'artifactPlan?': ArtifactPlanSchema.describe(
          "This is the plan for artifacts generated during assistant's calls. Stored in `call.artifact`.",
        ),
        'startSpeakingPlan?': StartSpeakingPlanSchema.describe(
          "This is the plan for when the assistant should start talking.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to start talking after the customer is done speaking.\n- The assistant is too fast to start talking after the customer is done speaking.\n- The assistant is so fast that it's actually interrupting the customer.",
        ),
        'stopSpeakingPlan?': StopSpeakingPlanSchema.describe(
          "This is the plan for when assistant should stop talking on customer interruption.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to recognize customer's interruption.\n- The assistant is too fast to recognize customer's interruption.\n- The assistant is getting interrupted by phrases that are just acknowledgments.\n- The assistant is getting interrupted by background noises.\n- The assistant is not properly stopping -- it starts talking right after getting interrupted.",
        ),
        'monitorPlan?': MonitorPlanSchema.describe(
          "This is the plan for real-time monitoring of the assistant's calls.\n\nUsage:\n- To enable live listening of the assistant's calls, set `monitorPlan.listenEnabled` to `true`.\n- To enable live control of the assistant's calls, set `monitorPlan.controlEnabled` to `true`.\n- To attach monitors to the assistant, set `monitorPlan.monitorIds` to the set of monitor ids.",
        ),
        'credentialIds?': type('string[]').describe(
          'These are the credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can provide a subset using this.',
        ),
        'server?': ServerSchema.describe(
          'This is where Vapi will send webhooks. You can find all webhooks available along with their shape in ServerMessage schema.\n\nThe order of precedence is:\n\n1. assistant.server.url\n2. phoneNumber.serverUrl\n3. org.serverUrl',
        ),
        'keypadInputPlan?': KeypadInputPlanSchema,
      }),
    )
    .output(AssistantSaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
