import { t } from 'elysia'

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = t.Object(
  {
    audioEncoding: t.Optional(
      t.UnionEnum(
        [
          'AUDIO_ENCODING_UNSPECIFIED',
          'AUDIO_ENCODING_LINEAR_16',
          'AUDIO_ENCODING_FLAC',
          'AUDIO_ENCODING_MULAW',
          'AUDIO_ENCODING_AMR',
          'AUDIO_ENCODING_AMR_WB',
          'AUDIO_ENCODING_OGG_OPUS',
          'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
        ],
        {
          description: 'Required. Audio encoding of the audio content to process.',
          default: undefined,
        },
      ),
    ),
    enableWordInfo: t.Optional(
      t.Boolean({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      }),
    ),
    modelVariant: t.Optional(
      t.UnionEnum(
        ['SPEECH_MODEL_VARIANT_UNSPECIFIED', 'USE_BEST_AVAILABLE', 'USE_STANDARD', 'USE_ENHANCED'],
        { description: 'Optional. Which variant of the Speech model to use.', default: undefined },
      ),
    ),
    phraseHints: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      }),
    ),
    sampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      }),
    ),
    singleUtterance: t.Optional(
      t.Boolean({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      }),
    ),
  },
  { description: 'Instructs the speech recognizer on how to process the audio content.' },
)

export const GoogleCloudDialogflowCxV3AudioInputSchema = t.Object(
  {
    audio: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      }),
    ),
    config: t.Optional(GoogleCloudDialogflowCxV3InputAudioConfigSchema),
  },
  { description: 'Represents the natural speech audio to be processed.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudDialogflowCxV3TestErrorSchema = t.Object(
  {
    status: t.Optional(GoogleRpcStatusSchema),
    testCase: t.Optional(t.String({ description: 'The test case resource name.' })),
    testTime: t.Optional(t.String({ description: 'The timestamp when the test was completed.' })),
  },
  { description: 'Error info for running a test.' },
)

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  { description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.' },
)

export const GoogleCloudDialogflowCxV3DtmfInputSchema = t.Object(
  {
    digits: t.Optional(t.String({ description: 'The dtmf digits.' })),
    finishDigit: t.Optional(t.String({ description: 'The finish digit (if any).' })),
  },
  { description: 'Represents the input for dtmf event.' },
)

export const GoogleCloudDialogflowCxV3EventInputSchema = t.Object(
  { event: t.Optional(t.String({ description: 'Name of the event.' })) },
  { description: 'Represents the event to trigger.' },
)

export const GoogleCloudDialogflowCxV3IntentInputSchema = t.Object(
  {
    intent: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  },
)

export const GoogleCloudDialogflowCxV3TextInputSchema = t.Object(
  {
    text: t.Optional(
      t.String({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      }),
    ),
  },
  { description: 'Represents the natural language text to be processed.' },
)

export const GoogleCloudDialogflowCxV3QueryInputSchema = t.Object(
  {
    audio: t.Optional(GoogleCloudDialogflowCxV3AudioInputSchema),
    dtmf: t.Optional(GoogleCloudDialogflowCxV3DtmfInputSchema),
    event: t.Optional(GoogleCloudDialogflowCxV3EventInputSchema),
    intent: t.Optional(GoogleCloudDialogflowCxV3IntentInputSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      }),
    ),
    text: t.Optional(GoogleCloudDialogflowCxV3TextInputSchema),
  },
  {
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  },
)

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = t.Object(
  {
    enableSentimentAnalysis: t.Optional(
      t.Boolean({ description: 'Whether sentiment analysis is enabled.' }),
    ),
    injectedParameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      }),
    ),
    input: t.Optional(GoogleCloudDialogflowCxV3QueryInputSchema),
    isWebhookEnabled: t.Optional(
      t.Boolean({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      }),
    ),
  },
  { description: 'The input from the human user.' },
)

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = t.Object(
  {},
  {
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audio: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      }),
    ),
  },
  { description: 'Represents one segment of audio.' },
)

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema, {
        description: 'Segments this audio response is composed of.',
      }),
    ),
  },
  {
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    ssml: t.Optional(
      t.String({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      }),
    ),
    text: t.Optional(t.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audioUri: t.Optional(
      t.String({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      }),
    ),
  },
  { description: 'Specifies an audio clip to be played by the client as part of the response.' },
)

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.String({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      }),
    ),
  },
  {
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  },
)

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    text: t.Optional(
      t.Array(t.String(), { description: 'Required. A collection of text responses.' }),
    ),
  },
  { description: 'The text response message.' },
)

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = t.Object(
  {
    channel: t.Optional(
      t.String({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      }),
    ),
    conversationSuccess: t.Optional(
      GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema,
    ),
    endInteraction: t.ReadonlyOptional(
      GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema,
    ),
    liveAgentHandoff: t.Optional(GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema),
    mixedAudio: t.ReadonlyOptional(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema),
    outputAudioText: t.Optional(GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Returns a response containing a custom, platform-specific payload.',
      }),
    ),
    playAudio: t.Optional(GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema),
    telephonyTransferCall: t.Optional(
      GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema,
    ),
    text: t.Optional(GoogleCloudDialogflowCxV3ResponseMessageTextSchema),
  },
  {
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  },
)

const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentModule = t.Module({
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent: t.Object(
    {
      additionalCases: t.Optional(t.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCases')),
      message: t.Optional(GoogleCloudDialogflowCxV3ResponseMessageSchema),
    },
    { description: 'The list of messages or conditional cases to activate for this case.' },
  ),
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase: t.Object(
    {
      caseContent: t.Optional(
        t.Array(t.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent'), {
          description: 'A list of case content.',
        }),
      ),
      condition: t.Optional(
        t.String({
          description:
            'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
        }),
      ),
    },
    {
      description:
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
    },
  ),
  GoogleCloudDialogflowCxV3FulfillmentConditionalCases: t.Object(
    {
      cases: t.Optional(
        t.Array(t.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase'), {
          description: 'A list of cascading if-else conditions.',
        }),
      ),
    },
    {
      description:
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
    },
  ),
})

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema =
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent',
  )

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema =
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase',
  )

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema =
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3FulfillmentConditionalCases',
  )

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = t.Object(
  {
    parameter: t.Optional(t.String({ description: 'Display name of the parameter.' })),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Setting a parameter value.' },
)

export const GoogleCloudDialogflowCxV3FulfillmentSchema = t.Object(
  {
    conditionalCases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema, {
        description: 'Conditional cases for this fulfillment.',
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
    returnPartialResponses: t.Optional(
      t.Boolean({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      }),
    ),
    setParameterActions: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema, {
        description: 'Set parameter values before executing the webhook.',
      }),
    ),
    tag: t.Optional(
      t.String({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      }),
    ),
    webhook: t.Optional(
      t.String({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
  },
  {
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  },
)

export const GoogleCloudDialogflowCxV3EventHandlerSchema = t.Object(
  {
    event: t.Optional(t.String({ description: 'Required. The name of the event to handle.' })),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      }),
    ),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: t.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
  },
  {
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  },
)

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = t.Object(
  {
    initialPromptFulfillment: t.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
    repromptEventHandlers: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3EventHandlerSchema, {
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      }),
    ),
  },
  { description: 'Configuration for how the filling of a parameter should be handled.' },
)

export const GoogleCloudDialogflowCxV3FormParameterSchema = t.Object(
  {
    defaultValue: t.Optional(t.Unknown()),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      }),
    ),
    entityType: t.Optional(
      t.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    fillBehavior: t.Optional(GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema),
    isList: t.Optional(
      t.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
    required: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
  },
  { description: 'Represents a form parameter.' },
)

export const GoogleCloudDialogflowCxV3FormSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3FormParameterSchema, {
        description: 'Parameters to collect from the user.',
      }),
    ),
  },
  {
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  },
)

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = t.Object(
  {
    condition: t.Optional(
      t.String({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    intent: t.Optional(
      t.String({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      }),
    ),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: t.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
  },
  {
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  },
)

export const GoogleCloudDialogflowCxV3PageSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      }),
    ),
    entryFulfillment: t.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
    eventHandlers: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3EventHandlerSchema, {
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      }),
    ),
    form: t.Optional(GoogleCloudDialogflowCxV3FormSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    transitionRouteGroups: t.Optional(
      t.Array(t.String(), {
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TransitionRouteSchema, {
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      }),
    ),
  },
  {
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  },
)

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'A description of the diff, showing the actual output vs expected output.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE'], {
        description: 'The type of diff.',
        default: undefined,
      }),
    ),
  },
  { description: 'The description of differences between original and replayed agent output.' },
)

export const GoogleCloudDialogflowCxV3IntentParameterSchema = t.Object(
  {
    entityType: t.Optional(
      t.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      }),
    ),
    isList: t.Optional(
      t.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
  },
  { description: 'Represents an intent parameter.' },
)

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = t.Object(
  {
    parameterId: t.Optional(
      t.String({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. The text for this part.' })),
  },
  { description: 'Represents a part of a training phrase.' },
)

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'Output only. The unique identifier of the training phrase.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      }),
    ),
    repeatCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Indicates how many times this example was added to the intent.',
      }),
    ),
  },
  { description: 'Represents an example that the agent is trained on to identify the intent.' },
)

export const GoogleCloudDialogflowCxV3IntentSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      }),
    ),
    isFallback: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3IntentParameterSchema, {
        description: 'The collection of parameters associated with the intent.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    trainingPhrases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema, {
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      }),
    ),
  },
  {
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
  },
)

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = t.Object(
  {
    currentPage: t.Optional(GoogleCloudDialogflowCxV3PageSchema),
    diagnosticInfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      }),
    ),
    differences: t.ReadonlyOptional(
      t.Array(GoogleCloudDialogflowCxV3TestRunDifferenceSchema, {
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      }),
    ),
    sessionParameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The session parameters available to the bot at this point.',
      }),
    ),
    status: t.Optional(GoogleRpcStatusSchema),
    textResponses: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ResponseMessageTextSchema, {
        description: 'The text responses from the agent for the turn.',
      }),
    ),
    triggeredIntent: t.Optional(GoogleCloudDialogflowCxV3IntentSchema),
  },
  { description: 'The output from the virtual agent.' },
)

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = t.Object(
  {
    userInput: t.Optional(GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema),
    virtualAgentOutput: t.Optional(
      GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema,
    ),
  },
  {
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  },
)

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = t.Object(
  {
    conversationTurns: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema, {
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      }),
    ),
    testResult: t.Optional(
      t.UnionEnum(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'], {
        description: 'Whether the test case passed in the agent environment.',
        default: undefined,
      }),
    ),
    testTime: t.Optional(t.String({ description: 'The time that the test was run.' })),
  },
  { description: 'Represents a result from running a test case in an agent environment.' },
)

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TestCaseResultSchema, {
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      }),
    ),
  },
  { description: 'The response message for TestCases.BatchRunTestCases.' },
)

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      }),
    ),
    result: t.Optional(
      t.UnionEnum(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'], {
        description:
          'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
        default: undefined,
      }),
    ),
    runTime: t.Optional(t.String({ description: 'Time when the continuous testing run starts.' })),
    testCaseResults: t.Optional(
      t.Array(t.String(), {
        description: 'A list of individual test case results names in this continuous test run.',
      }),
    ),
  },
  { description: 'Represents a result from running a test case in an agent environment.' },
)

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = t.Object(
  {
    agentEscalated: t.Optional(
      t.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: t.Optional(t.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: t.Optional(
      t.Array(
        t.UnionEnum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'], {
          default: undefined,
        }),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: t.Optional(t.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: t.Optional(t.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: t.Optional(
      t.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    userEscalated: t.Optional(
      t.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: t.Optional(
      t.Array(t.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = t.Object(
  { turnSignals: t.Optional(GoogleCloudDialogflowCxV3TurnSignalsSchema) },
  {
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata in google::longrunning::Operation for Knowledge operations.' },
)

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = t.Object(
  { genericMetadata: t.Optional(GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema) },
  { description: 'Metadata for CreateDocument operation.' },
)

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = t.Object(
  {
    version: t.Optional(
      t.String({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  },
)

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = t.Object(
  { genericMetadata: t.Optional(GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema) },
  { description: 'Metadata for DeleteDocument operation.' },
)

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = t.Object(
  {
    testErrors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TestErrorSchema, {
        description: 'Errors of running deployment tests.',
      }),
    ),
  },
  { description: 'Metadata returned for the Environments.DeployFlow long running operation.' },
)

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = t.Object(
  {
    enableContinuousRun: t.Optional(
      t.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      }),
    ),
    enablePredeploymentRun: t.Optional(
      t.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      }),
    ),
    testCases: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      }),
    ),
  },
  { description: 'The configuration for continuous tests.' },
)

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = t.Object(
  {
    version: t.Optional(
      t.String({ description: 'Required. Format: projects//locations//agents//flows//versions/.' }),
    ),
  },
  { description: 'Configuration for the version.' },
)

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = t.Object(
  {
    allowedCaCerts: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      }),
    ),
    password: t.Optional(t.String({ description: 'The password for HTTP Basic authentication.' })),
    requestHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The HTTP request headers to send together with webhook requests.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      }),
    ),
    username: t.Optional(t.String({ description: 'The user name for HTTP Basic authentication.' })),
  },
  { description: 'Represents configuration for a generic web service.' },
)

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = t.Object(
  {
    genericWebService: t.Optional(GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema),
    service: t.Optional(
      t.String({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      }),
    ),
  },
  {
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  },
)

export const GoogleCloudDialogflowCxV3WebhookSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'Indicates whether the webhook is disabled.' })),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      }),
    ),
    genericWebService: t.Optional(GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
    serviceDirectory: t.Optional(GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema),
    timeout: t.Optional(
      t.String({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      }),
    ),
  },
  {
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  },
)

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = t.Object(
  {
    webhookOverrides: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3WebhookSchema, {
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      }),
    ),
  },
  { description: 'Configuration for webhooks.' },
)

export const GoogleCloudDialogflowCxV3EnvironmentSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCasesConfig: t.Optional(GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Update time of this environment.', readOnly: true }),
    ),
    versionConfigs: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema, {
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      }),
    ),
    webhookConfig: t.Optional(GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema),
  },
  {
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  },
)

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = t.Object(
  {
    deployment: t.Optional(
      t.String({
        description:
          'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
      }),
    ),
    environment: t.Optional(GoogleCloudDialogflowCxV3EnvironmentSchema),
  },
  { description: 'The response message for Environments.DeployFlow.' },
)

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = t.Object(
  {
    agentContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      }),
    ),
  },
  { description: 'The response message for Agents.ExportAgent.' },
)

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = t.Object(
  {
    flowContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      }),
    ),
  },
  { description: 'The response message for Flows.ExportFlow.' },
)

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  },
)

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ExportTestCases.' },
)

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = t.Object(
  { genericMetadata: t.Optional(GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema) },
  { description: 'Metadata for ImportDocuments operation.' },
)

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  { description: 'Response message for Documents.ImportDocuments.' },
)

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = t.Object(
  {
    flow: t.Optional(
      t.String({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
  },
  { description: 'The response message for Flows.ImportFlow.' },
)

export const GoogleCloudDialogflowCxV3TestConfigSchema = t.Object(
  {
    flow: t.Optional(
      t.String({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    page: t.Optional(
      t.String({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    trackingParameters: t.Optional(
      t.Array(t.String(), {
        description: 'Session parameters to be compared when calculating differences.',
      }),
    ),
  },
  { description: 'Represents configurations for a test case.' },
)

export const GoogleCloudDialogflowCxV3TestCaseSchema = t.Object(
  {
    creationTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When the test was created.', readOnly: true }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      }),
    ),
    lastTestResult: t.Optional(GoogleCloudDialogflowCxV3TestCaseResultSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      }),
    ),
    notes: t.Optional(
      t.String({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      }),
    ),
    testCaseConversationTurns: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema, {
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      }),
    ),
    testConfig: t.Optional(GoogleCloudDialogflowCxV3TestConfigSchema),
  },
  { description: 'Represents a test case.' },
)

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = t.Object(
  {
    status: t.Optional(GoogleRpcStatusSchema),
    testCase: t.Optional(GoogleCloudDialogflowCxV3TestCaseSchema),
  },
  { description: 'Error info for importing a test.' },
)

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TestCaseErrorSchema, {
        description: 'Errors for failed test cases.',
      }),
    ),
  },
  { description: 'Metadata returned for the TestCases.ImportTestCases long running operation.' },
)

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ImportTestCases.' },
)

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      }),
    ),
    justCollected: t.Optional(
      t.Boolean({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      }),
    ),
    required: t.Optional(
      t.Boolean({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED'], {
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Represents parameter information.' },
)

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = t.Object(
  {
    parameterInfo: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema, {
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      }),
    ),
  },
  { description: 'Represents form information.' },
)

export const GoogleCloudDialogflowCxV3PageInfoSchema = t.Object(
  {
    currentPage: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      }),
    ),
    formInfo: t.Optional(GoogleCloudDialogflowCxV3PageInfoFormInfoSchema),
  },
  { description: 'Represents page information communicated to and from the webhook.' },
)

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = t.Object(
  { genericMetadata: t.Optional(GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema) },
  { description: 'Metadata for ReloadDocument operation.' },
)

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  {
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  },
)

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = t.Object(
  { continuousTestResult: t.Optional(GoogleCloudDialogflowCxV3ContinuousTestResultSchema) },
  { description: 'The response message for Environments.RunContinuousTest.' },
)

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  },
)

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = t.Object(
  { result: t.Optional(GoogleCloudDialogflowCxV3TestCaseResultSchema) },
  { description: 'The response message for TestCases.RunTestCase.' },
)

export const GoogleCloudDialogflowCxV3SessionInfoSchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      }),
    ),
    session: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      }),
    ),
  },
  { description: 'Represents session information communicated to and from the webhook.' },
)

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = t.Object(
  { genericMetadata: t.Optional(GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema) },
  { description: 'Metadata for UpdateDocument operation.' },
)

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = t.Object(
  {
    tag: t.Optional(
      t.String({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      }),
    ),
  },
  { description: 'Represents fulfillment information communicated to the webhook.' },
)

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema = t.Object(
  {
    originalValue: t.Optional(
      t.String({
        description: 'Always present. Original text value extracted from user utterance.',
      }),
    ),
    resolvedValue: t.Optional(t.Unknown()),
  },
  { description: 'Represents a value for an intent parameter.' },
)

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Always present. The display name of the last matched intent.' }),
    ),
    lastMatchedIntent: t.Optional(
      t.String({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: t.Optional(
      t.Record(
        t.String(),
        GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
        {
          description:
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
        },
      ),
    ),
  },
  { description: 'Represents intent information communicated to the webhook.' },
)

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  { description: 'Represents the result of sentiment analysis.' },
)

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = t.Object(
  {
    detectIntentResponseId: t.Optional(
      t.String({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      }),
    ),
    dtmfDigits: t.Optional(
      t.String({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      }),
    ),
    fulfillmentInfo: t.Optional(GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema),
    intentInfo: t.Optional(GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema),
    languageCode: t.Optional(
      t.String({ description: 'The language code specified in the original request.' }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      }),
    ),
    pageInfo: t.Optional(GoogleCloudDialogflowCxV3PageInfoSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Custom data set in QueryParameters.payload.',
      }),
    ),
    sentimentAnalysisResult: t.Optional(
      GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema,
    ),
    sessionInfo: t.Optional(GoogleCloudDialogflowCxV3SessionInfoSchema),
    text: t.Optional(
      t.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: t.Optional(
      t.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: t.Optional(
      t.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: t.Optional(
      t.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  },
)

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = t.Object(
  {
    mergeBehavior: t.Optional(
      t.UnionEnum(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE'], {
        description: 'Merge behavior for `messages`.',
        default: undefined,
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
  },
  { description: 'Represents a fulfillment response to the user.' },
)

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = t.Object(
  {
    fulfillmentResponse: t.Optional(
      GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema,
    ),
    pageInfo: t.Optional(GoogleCloudDialogflowCxV3PageInfoSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Value to append directly to QueryResult.webhook_payloads.',
      }),
    ),
    sessionInfo: t.Optional(GoogleCloudDialogflowCxV3SessionInfoSchema),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
  },
  { description: 'The response message for a webhook call.' },
)

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
      }),
    ),
  },
  {
    description:
      'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
  },
)

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = t.Object(
  {
    enableInteractionLogging: t.Optional(
      t.Boolean({ description: 'If true, DF Interaction logging is currently enabled.' }),
    ),
    enableStackdriverLogging: t.Optional(
      t.Boolean({ description: 'If true, StackDriver logging is currently enabled.' }),
    ),
  },
  { description: 'Define behaviors on logging.' },
)

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = t.Object(
  {
    audioExportGcsDestination: t.Optional(GoogleCloudDialogflowCxV3beta1GcsDestinationSchema),
    loggingSettings: t.Optional(
      GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema,
    ),
  },
  {
    description:
      'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
  },
)

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = t.Object(
  {
    enableSpeechAdaptation: t.Optional(
      t.Boolean({ description: 'Whether to use speech adaptation for speech recognition.' }),
    ),
  },
  { description: 'Settings related to speech recognition.' },
)

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
      }),
    ),
    ssmlGender: t.Optional(
      t.UnionEnum(
        [
          'SSML_VOICE_GENDER_UNSPECIFIED',
          'SSML_VOICE_GENDER_MALE',
          'SSML_VOICE_GENDER_FEMALE',
          'SSML_VOICE_GENDER_NEUTRAL',
        ],
        {
          description:
            'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Description of which voice to use for speech synthesis.' },
)

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = t.Object(
  {
    effectsProfileId: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
      }),
    ),
    pitch: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      }),
    ),
    speakingRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      }),
    ),
    voice: t.Optional(GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema),
    volumeGainDb: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      }),
    ),
  },
  { description: 'Configuration of how speech should be synthesized.' },
)

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = t.Object(
  {
    synthesizeSpeechConfigs: t.Optional(
      t.Record(t.String(), GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema, {
        description:
          'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
      }),
    ),
  },
  { description: 'Settings related to speech generating.' },
)

export const GoogleCloudDialogflowCxV3beta1AgentSchema = t.Object(
  {
    advancedSettings: t.Optional(GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema),
    avatarUri: t.Optional(
      t.String({
        description:
          "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
      }),
    ),
    defaultLanguageCode: t.Optional(
      t.String({
        description:
          'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the agent, unique within the location.',
      }),
    ),
    enableSpellCorrection: t.Optional(
      t.Boolean({
        description:
          'Indicates if automatic spell correction is enabled in detect intent requests.',
      }),
    ),
    enableStackdriverLogging: t.Optional(
      t.Boolean({
        description:
          'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
      }),
    ),
    locked: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
      }),
    ),
    securitySettings: t.Optional(
      t.String({
        description:
          'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
      }),
    ),
    speechToTextSettings: t.Optional(GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema),
    startFlow: t.Optional(
      t.String({
        description:
          'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    supportedLanguageCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of all languages supported by the agent (except for the `default_language_code`).',
      }),
    ),
    textToSpeechSettings: t.Optional(GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema),
    timeZone: t.Optional(
      t.String({
        description:
          'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
      }),
    ),
  },
  {
    description:
      'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name.' })),
    name: t.Optional(t.String({ description: 'Name.' })),
  },
  { description: 'Resource name and display name.' },
)

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = t.Object(
  {
    detail: t.Optional(t.String({ description: 'The message detail.' })),
    resourceNames: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResourceNameSchema, {
        description: 'The resource names of the resources where the message is found.',
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_TYPE_UNSPECIFIED',
          'AGENT',
          'INTENT',
          'INTENT_TRAINING_PHRASE',
          'INTENT_PARAMETER',
          'INTENTS',
          'INTENT_TRAINING_PHRASES',
          'ENTITY_TYPE',
          'ENTITY_TYPES',
          'WEBHOOK',
          'FLOW',
          'PAGE',
          'PAGES',
          'TRANSITION_ROUTE_GROUP',
        ],
        {
          description: 'The type of the resources where the message is found.',
          default: undefined,
        },
      ),
    ),
    resources: t.Optional(
      t.Array(t.String(), {
        description: 'The names of the resources where the message is found.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'], {
        description: 'Indicates the severity of the message.',
        default: undefined,
      }),
    ),
  },
  { description: 'Agent/flow validation message.' },
)

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last time the flow was validated.' })),
    validationMessages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema, {
        description: 'Contains all validation messages.',
      }),
    ),
  },
  { description: 'The response message for Flows.GetFlowValidationResult.' },
)

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = t.Object(
  {
    flowValidationResults: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema, {
        description: 'Contains all flow validation results.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
      }),
    ),
  },
  { description: 'The response message for Agents.GetAgentValidationResult.' },
)

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = t.Object(
  {
    audioEncoding: t.Optional(
      t.UnionEnum(
        [
          'AUDIO_ENCODING_UNSPECIFIED',
          'AUDIO_ENCODING_LINEAR_16',
          'AUDIO_ENCODING_FLAC',
          'AUDIO_ENCODING_MULAW',
          'AUDIO_ENCODING_AMR',
          'AUDIO_ENCODING_AMR_WB',
          'AUDIO_ENCODING_OGG_OPUS',
          'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
        ],
        {
          description: 'Required. Audio encoding of the audio content to process.',
          default: undefined,
        },
      ),
    ),
    enableWordInfo: t.Optional(
      t.Boolean({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      }),
    ),
    modelVariant: t.Optional(
      t.UnionEnum(
        ['SPEECH_MODEL_VARIANT_UNSPECIFIED', 'USE_BEST_AVAILABLE', 'USE_STANDARD', 'USE_ENHANCED'],
        { description: 'Optional. Which variant of the Speech model to use.', default: undefined },
      ),
    ),
    phraseHints: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      }),
    ),
    sampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      }),
    ),
    singleUtterance: t.Optional(
      t.Boolean({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      }),
    ),
  },
  { description: 'Instructs the speech recognizer on how to process the audio content.' },
)

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = t.Object(
  {
    audio: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      }),
    ),
    config: t.Optional(GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema),
  },
  { description: 'Represents the natural speech audio to be processed.' },
)

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
      }),
    ),
  },
  { description: 'The request message for TestCases.BatchDeleteTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = t.Object(
  {
    status: t.Optional(GoogleRpcStatusSchema),
    testCase: t.Optional(t.String({ description: 'The test case resource name.' })),
    testTime: t.Optional(t.String({ description: 'The timestamp when the test was completed.' })),
  },
  { description: 'Error info for running a test.' },
)

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  { description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.' },
)

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = t.Object(
  {
    environment: t.Optional(
      t.String({
        description:
          'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCases: t.Optional(
      t.Array(t.String(), {
        description: 'Required. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  { description: 'The request message for TestCases.BatchRunTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = t.Object(
  {
    digits: t.Optional(t.String({ description: 'The dtmf digits.' })),
    finishDigit: t.Optional(t.String({ description: 'The finish digit (if any).' })),
  },
  { description: 'Represents the input for dtmf event.' },
)

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = t.Object(
  { event: t.Optional(t.String({ description: 'Name of the event.' })) },
  { description: 'Represents the event to trigger.' },
)

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = t.Object(
  {
    intent: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  },
)

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = t.Object(
  {
    text: t.Optional(
      t.String({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      }),
    ),
  },
  { description: 'Represents the natural language text to be processed.' },
)

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = t.Object(
  {
    audio: t.Optional(GoogleCloudDialogflowCxV3beta1AudioInputSchema),
    dtmf: t.Optional(GoogleCloudDialogflowCxV3beta1DtmfInputSchema),
    event: t.Optional(GoogleCloudDialogflowCxV3beta1EventInputSchema),
    intent: t.Optional(GoogleCloudDialogflowCxV3beta1IntentInputSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      }),
    ),
    text: t.Optional(GoogleCloudDialogflowCxV3beta1TextInputSchema),
  },
  {
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  },
)

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = t.Object(
  {
    enableSentimentAnalysis: t.Optional(
      t.Boolean({ description: 'Whether sentiment analysis is enabled.' }),
    ),
    injectedParameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      }),
    ),
    input: t.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    isWebhookEnabled: t.Optional(
      t.Boolean({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      }),
    ),
  },
  { description: 'The input from the human user.' },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = t.Object(
  {},
  {
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audio: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      }),
    ),
  },
  { description: 'Represents one segment of audio.' },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema, {
        description: 'Segments this audio response is composed of.',
      }),
    ),
  },
  {
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    ssml: t.Optional(
      t.String({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      }),
    ),
    text: t.Optional(t.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audioUri: t.Optional(
      t.String({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      }),
    ),
  },
  { description: 'Specifies an audio clip to be played by the client as part of the response.' },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.String({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      }),
    ),
  },
  {
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = t.Object(
  {
    allowPlaybackInterruption: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    text: t.Optional(
      t.Array(t.String(), { description: 'Required. A collection of text responses.' }),
    ),
  },
  { description: 'The text response message.' },
)

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = t.Object(
  {
    channel: t.Optional(
      t.String({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      }),
    ),
    conversationSuccess: t.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema,
    ),
    endInteraction: t.ReadonlyOptional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema,
    ),
    liveAgentHandoff: t.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema,
    ),
    mixedAudio: t.ReadonlyOptional(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema),
    outputAudioText: t.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Returns a response containing a custom, platform-specific payload.',
      }),
    ),
    playAudio: t.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema),
    telephonyTransferCall: t.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema,
    ),
    text: t.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema),
  },
  {
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  },
)

const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentModule = t.Module({
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent: t.Object(
    {
      additionalCases: t.Optional(
        t.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases'),
      ),
      message: t.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
    },
    { description: 'The list of messages or conditional cases to activate for this case.' },
  ),
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase: t.Object(
    {
      caseContent: t.Optional(
        t.Array(t.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent'), {
          description: 'A list of case content.',
        }),
      ),
      condition: t.Optional(
        t.String({
          description:
            'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
        }),
      ),
    },
    {
      description:
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
    },
  ),
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases: t.Object(
    {
      cases: t.Optional(
        t.Array(t.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase'), {
          description: 'A list of cascading if-else conditions.',
        }),
      ),
    },
    {
      description:
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
    },
  ),
})

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema =
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent',
  )

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema =
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase',
  )

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema =
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentModule.Import(
    'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases',
  )

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = t.Object(
  {
    parameter: t.Optional(t.String({ description: 'Display name of the parameter.' })),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Setting a parameter value.' },
)

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = t.Object(
  {
    conditionalCases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema, {
        description: 'Conditional cases for this fulfillment.',
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
    returnPartialResponses: t.Optional(
      t.Boolean({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      }),
    ),
    setParameterActions: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema, {
        description: 'Set parameter values before executing the webhook.',
      }),
    ),
    tag: t.Optional(
      t.String({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      }),
    ),
    webhook: t.Optional(
      t.String({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
  },
  {
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  },
)

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = t.Object(
  {
    event: t.Optional(t.String({ description: 'Required. The name of the event to handle.' })),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      }),
    ),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: t.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
  },
  {
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  },
)

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = t.Object(
  {
    initialPromptFulfillment: t.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
    repromptEventHandlers: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      }),
    ),
  },
  { description: 'Configuration for how the filling of a parameter should be handled.' },
)

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = t.Object(
  {
    defaultValue: t.Optional(t.Unknown()),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      }),
    ),
    entityType: t.Optional(
      t.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    fillBehavior: t.Optional(GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema),
    isList: t.Optional(
      t.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
    required: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
  },
  { description: 'Represents a form parameter.' },
)

export const GoogleCloudDialogflowCxV3beta1FormSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1FormParameterSchema, {
        description: 'Parameters to collect from the user.',
      }),
    ),
  },
  {
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  },
)

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = t.Object(
  {
    condition: t.Optional(
      t.String({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    intent: t.Optional(
      t.String({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      }),
    ),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: t.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
  },
  {
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  },
)

export const GoogleCloudDialogflowCxV3beta1PageSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      }),
    ),
    entryFulfillment: t.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
    eventHandlers: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      }),
    ),
    form: t.Optional(GoogleCloudDialogflowCxV3beta1FormSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    transitionRouteGroups: t.Optional(
      t.Array(t.String(), {
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      }),
    ),
  },
  {
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  },
)

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'A description of the diff, showing the actual output vs expected output.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE'], {
        description: 'The type of diff.',
        default: undefined,
      }),
    ),
  },
  { description: 'The description of differences between original and replayed agent output.' },
)

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = t.Object(
  {
    entityType: t.Optional(
      t.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      }),
    ),
    isList: t.Optional(
      t.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
  },
  { description: 'Represents an intent parameter.' },
)

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = t.Object(
  {
    parameterId: t.Optional(
      t.String({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. The text for this part.' })),
  },
  { description: 'Represents a part of a training phrase.' },
)

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'Output only. The unique identifier of the training phrase.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      }),
    ),
    repeatCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Indicates how many times this example was added to the intent.',
      }),
    ),
  },
  {
    description:
      'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
  },
)

export const GoogleCloudDialogflowCxV3beta1IntentSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      }),
    ),
    isFallback: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema, {
        description: 'The collection of parameters associated with the intent.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    trainingPhrases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema, {
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      }),
    ),
  },
  {
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
  },
)

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = t.Object(
  {
    currentPage: t.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    diagnosticInfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      }),
    ),
    differences: t.ReadonlyOptional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema, {
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      }),
    ),
    sessionParameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The session parameters available to the bot at this point.',
      }),
    ),
    status: t.Optional(GoogleRpcStatusSchema),
    textResponses: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema, {
        description: 'The text responses from the agent for the turn.',
      }),
    ),
    triggeredIntent: t.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
  },
  { description: 'The output from the virtual agent.' },
)

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = t.Object(
  {
    userInput: t.Optional(GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema),
    virtualAgentOutput: t.Optional(
      GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema,
    ),
  },
  {
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  },
)

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = t.Object(
  {
    conversationTurns: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema, {
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      }),
    ),
    testResult: t.Optional(
      t.UnionEnum(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'], {
        description: 'Whether the test case passed in the agent environment.',
        default: undefined,
      }),
    ),
    testTime: t.Optional(t.String({ description: 'The time that the test was run.' })),
  },
  { description: 'Represents a result from running a test case in an agent environment.' },
)

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema, {
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      }),
    ),
  },
  { description: 'The response message for TestCases.BatchRunTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = t.Object(
  {
    covered: t.Optional(
      t.Boolean({
        description:
          "Whether or not the intent is covered by at least one of the agent's test cases.",
      }),
    ),
    intent: t.Optional(t.String({ description: 'The intent full resource name' })),
  },
  { description: "The agent's intent." },
)

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = t.Object(
  {
    coverageScore: t.Optional(
      t.Number({
        format: 'float',
        description: 'The percent of intents in the agent that are covered.',
      }),
    ),
    intents: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema, {
        description: 'The list of Intents present in the agent',
      }),
    ),
  },
  {
    description:
      "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
  },
)

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
      }),
    ),
    transitionRoutes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description: 'Transition routes associated with the TransitionRouteGroup.',
      }),
    ),
  },
  {
    description:
      'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
  },
)

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema =
  t.Object(
    {
      covered: t.Optional(
        t.Boolean({
          description:
            "Whether or not the transition route is covered by at least one of the agent's test cases.",
        }),
      ),
      transitionRoute: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
    },
    { description: 'A transition coverage in a transition route group.' },
  )

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema = t.Object(
  {
    coverageScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The percent of transition routes in the transition route group that are covered.',
      }),
    ),
    routeGroup: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
    transitions: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema, {
        description: 'The list of transition routes and coverage in the transition route group.',
      }),
    ),
  },
  { description: 'Coverage result message for one transition route group.' },
)

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = t.Object(
  {
    coverageScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The percent of transition routes in all the transition route groups that are covered.',
      }),
    ),
    coverages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema, {
        description: 'Transition route group coverages.',
      }),
    ),
  },
  {
    description:
      "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
  },
)

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = t.Object(
  {
    classificationThreshold: t.Optional(
      t.Number({
        format: 'float',
        description:
          'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
      }),
    ),
    modelTrainingMode: t.Optional(
      t.UnionEnum(
        [
          'MODEL_TRAINING_MODE_UNSPECIFIED',
          'MODEL_TRAINING_MODE_AUTOMATIC',
          'MODEL_TRAINING_MODE_MANUAL',
        ],
        { description: 'Indicates NLU model training mode.', default: undefined },
      ),
    ),
    modelType: t.Optional(
      t.UnionEnum(['MODEL_TYPE_UNSPECIFIED', 'MODEL_TYPE_STANDARD', 'MODEL_TYPE_ADVANCED'], {
        description: 'Indicates the type of NLU model.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings related to NLU.' },
)

export const GoogleCloudDialogflowCxV3beta1FlowSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. The human-readable name of the flow.' }),
    ),
    eventHandlers: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    nluSettings: t.Optional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
    transitionRouteGroups: t.Optional(
      t.Array(t.String(), {
        description:
          "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description:
          'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
      }),
    ),
  },
  {
    description:
      'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
  },
)

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = t.Object(
  {
    flow: t.Optional(GoogleCloudDialogflowCxV3beta1FlowSchema),
    page: t.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
  },
  { description: 'The source or target of a transition.' },
)

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = t.Object(
  {
    covered: t.Optional(
      t.Boolean({
        description:
          "Whether or not the transition is covered by at least one of the agent's test cases.",
      }),
    ),
    eventHandler: t.Optional(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of a transition in the transition list. Starting from 0.',
      }),
    ),
    source: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema),
    target: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema),
    transitionRoute: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
  },
  { description: 'A transition in a page.' },
)

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = t.Object(
  {
    coverageScore: t.Optional(
      t.Number({
        format: 'float',
        description: 'The percent of transitions in the agent that are covered.',
      }),
    ),
    transitions: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema, {
        description: 'The list of Transitions present in the agent.',
      }),
    ),
  },
  {
    description:
      "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
  },
)

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = t.Object(
  {
    agent: t.Optional(
      t.String({
        description: 'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
      }),
    ),
    intentCoverage: t.Optional(GoogleCloudDialogflowCxV3beta1IntentCoverageSchema),
    routeGroupCoverage: t.Optional(
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema,
    ),
    transitionCoverage: t.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema),
  },
  { description: 'The response message for TestCases.CalculateCoverage.' },
)

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'The action of the change.' })),
    createTime: t.Optional(t.String({ description: 'The timestamp of the change.' })),
    displayName: t.Optional(
      t.String({ description: 'The affected resource display name of the change.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
      }),
    ),
    resource: t.Optional(t.String({ description: 'The affected resource name of the change.' })),
    type: t.Optional(t.String({ description: 'The affected resource type.' })),
    userEmail: t.Optional(t.String({ description: 'Email address of the authenticated user.' })),
  },
  { description: 'Changelogs represents a change made to a given agent.' },
)

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
      }),
    ),
    targetVersion: t.Optional(
      t.String({
        description:
          'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  { description: 'The request message for Versions.CompareVersions.' },
)

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = t.Object(
  {
    baseVersionContentJson: t.Optional(
      t.String({ description: 'JSON representation of the base version content.' }),
    ),
    compareTime: t.Optional(
      t.String({ description: 'The timestamp when the two version compares.' }),
    ),
    targetVersionContentJson: t.Optional(
      t.String({ description: 'JSON representation of the target version content.' }),
    ),
  },
  { description: 'The response message for Versions.CompareVersions.' },
)

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      }),
    ),
    result: t.Optional(
      t.UnionEnum(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'], {
        description:
          'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
        default: undefined,
      }),
    ),
    runTime: t.Optional(t.String({ description: 'Time when the continuous testing run starts.' })),
    testCaseResults: t.Optional(
      t.Array(t.String(), {
        description: 'A list of individual test case results names in this continuous test run.',
      }),
    ),
  },
  { description: 'Represents a result from running a test case in an agent environment.' },
)

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = t.Object(
  {
    agentEscalated: t.Optional(
      t.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: t.Optional(t.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: t.Optional(
      t.Array(
        t.UnionEnum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'], {
          default: undefined,
        }),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: t.Optional(t.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: t.Optional(t.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: t.Optional(
      t.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    userEscalated: t.Optional(
      t.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: t.Optional(
      t.Array(t.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = t.Object(
  { turnSignals: t.Optional(GoogleCloudDialogflowCxV3beta1TurnSignalsSchema) },
  {
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata in google::longrunning::Operation for Knowledge operations.' },
)

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for CreateDocument operation.' },
)

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = t.Object(
  {
    version: t.Optional(
      t.String({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  },
)

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for DeleteDocument operation.' },
)

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = t.Object(
  {
    testErrors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, {
        description: 'Errors of running deployment tests.',
      }),
    ),
  },
  { description: 'Metadata returned for the Environments.DeployFlow long running operation.' },
)

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = t.Object(
  {
    flowVersion: t.Optional(
      t.String({
        description:
          'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
      }),
    ),
  },
  { description: 'The request message for Environments.DeployFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = t.Object(
  {
    enableContinuousRun: t.Optional(
      t.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      }),
    ),
    enablePredeploymentRun: t.Optional(
      t.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      }),
    ),
    testCases: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      }),
    ),
  },
  { description: 'The configuration for continuous tests.' },
)

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = t.Object(
  {
    version: t.Optional(
      t.String({ description: 'Required. Format: projects//locations//agents//flows//versions/.' }),
    ),
  },
  { description: 'Configuration for the version.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = t.Object(
  {
    allowedCaCerts: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      }),
    ),
    password: t.Optional(t.String({ description: 'The password for HTTP Basic authentication.' })),
    requestHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The HTTP request headers to send together with webhook requests.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      }),
    ),
    username: t.Optional(t.String({ description: 'The user name for HTTP Basic authentication.' })),
  },
  { description: 'Represents configuration for a generic web service.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = t.Object(
  {
    genericWebService: t.Optional(GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema),
    service: t.Optional(
      t.String({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      }),
    ),
  },
  {
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  },
)

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'Indicates whether the webhook is disabled.' })),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      }),
    ),
    genericWebService: t.Optional(GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
    serviceDirectory: t.Optional(GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema),
    timeout: t.Optional(
      t.String({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      }),
    ),
  },
  {
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  },
)

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = t.Object(
  {
    webhookOverrides: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema, {
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      }),
    ),
  },
  { description: 'Configuration for webhooks.' },
)

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCasesConfig: t.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Update time of this environment.', readOnly: true }),
    ),
    versionConfigs: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema, {
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      }),
    ),
    webhookConfig: t.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema),
  },
  {
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  },
)

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = t.Object(
  {
    deployment: t.Optional(
      t.String({
        description:
          'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
      }),
    ),
    environment: t.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentSchema),
  },
  { description: 'The response message for Environments.DeployFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = t.Object(
  {
    deploymentTestResults: t.Optional(
      t.Array(t.String(), {
        description:
          'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
      }),
    ),
    experiment: t.Optional(
      t.String({
        description:
          'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
      }),
    ),
  },
  { description: 'Result of the deployment.' },
)

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'End time of this deployment.' })),
    flowVersion: t.Optional(
      t.String({
        description:
          'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
      }),
    ),
    result: t.Optional(GoogleCloudDialogflowCxV3beta1DeploymentResultSchema),
    startTime: t.Optional(t.String({ description: 'Start time of this deployment.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'], {
        description: 'The current state of the deployment.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
  },
)

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = t.Object(
  {
    audioEncoding: t.Optional(
      t.UnionEnum(
        [
          'OUTPUT_AUDIO_ENCODING_UNSPECIFIED',
          'OUTPUT_AUDIO_ENCODING_LINEAR_16',
          'OUTPUT_AUDIO_ENCODING_MP3',
          'OUTPUT_AUDIO_ENCODING_MP3_64_KBPS',
          'OUTPUT_AUDIO_ENCODING_OGG_OPUS',
          'OUTPUT_AUDIO_ENCODING_MULAW',
        ],
        {
          description: 'Required. Audio encoding of the synthesized audio content.',
          default: undefined,
        },
      ),
    ),
    sampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
      }),
    ),
    synthesizeSpeechConfig: t.Optional(GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema),
  },
  { description: 'Instructs the speech synthesizer how to generate the output audio content.' },
)

export const GoogleTypeLatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = t.Object(
  {
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  { description: 'An **entity entry** for an associated entity type.' },
)

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities to override or supplement the custom entity type.',
      }),
    ),
    entityOverrideMode: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
          'ENTITY_OVERRIDE_MODE_OVERRIDE',
          'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
      }),
    ),
  },
  {
    description:
      'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = t.Object(
  {
    analyzeQueryTextSentiment: t.Optional(
      t.Boolean({
        description:
          'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
      }),
    ),
    channel: t.Optional(
      t.String({
        description:
          'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
      }),
    ),
    currentPage: t.Optional(
      t.String({
        description:
          'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
      }),
    ),
    disableWebhook: t.Optional(
      t.Boolean({ description: 'Whether to disable webhook calls for this request.' }),
    ),
    flowVersions: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
      }),
    ),
    geoLocation: t.Optional(GoogleTypeLatLngSchema),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
      }),
    ),
    sessionEntityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema, {
        description:
          'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
      }),
    ),
    webhookHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
      }),
    ),
  },
  { description: 'Represents the parameters of a conversational query.' },
)

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = t.Object(
  {
    outputAudioConfig: t.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryInput: t.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    queryParams: t.Optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
  },
  { description: "The request to detect user's intent." },
)

export const GoogleCloudDialogflowCxV3beta1MatchSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
      }),
    ),
    event: t.Optional(
      t.String({
        description:
          'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
      }),
    ),
    intent: t.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
    matchType: t.Optional(
      t.UnionEnum(
        [
          'MATCH_TYPE_UNSPECIFIED',
          'INTENT',
          'DIRECT_INTENT',
          'PARAMETER_FILLING',
          'NO_MATCH',
          'NO_INPUT',
          'EVENT',
        ],
        { description: 'Type of this Match.', default: undefined },
      ),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    resolvedInput: t.Optional(
      t.String({
        description:
          'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
      }),
    ),
  },
  { description: 'Represents one match result of MatchIntent.' },
)

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
  },
)

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = t.Object(
  {
    currentPage: t.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    diagnosticInfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
      }),
    ),
    dtmf: t.Optional(GoogleCloudDialogflowCxV3beta1DtmfInputSchema),
    intent: t.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
    intentDetectionConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    match: t.Optional(GoogleCloudDialogflowCxV3beta1MatchSchema),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    responseMessages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description:
          'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
      }),
    ),
    sentimentAnalysisResult: t.Optional(
      GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema,
    ),
    text: t.Optional(
      t.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: t.Optional(
      t.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: t.Optional(
      t.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: t.Optional(
      t.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    webhookPayloads: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
      }),
    ),
    webhookStatuses: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'The list of webhook call status in the order of call sequence.',
      }),
    ),
  },
  { description: 'Represents the result of a conversational query.' },
)

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = t.Object(
  {
    allowCancellation: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
      }),
    ),
    outputAudio: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      }),
    ),
    outputAudioConfig: t.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryResult: t.Optional(GoogleCloudDialogflowCxV3beta1QueryResultSchema),
    responseId: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      }),
    ),
    responseType: t.Optional(
      t.UnionEnum(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL', 'FINAL'], {
        description: 'Response type.',
        default: undefined,
      }),
    ),
  },
  { description: 'The message returned from the DetectIntent method.' },
)

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = t.Object(
  { value: t.Optional(t.String({ description: 'Required. The word or phrase to be excluded.' })) },
  { description: 'An excluded entity phrase that should not be matched.' },
)

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = t.Object(
  {
    autoExpansionMode: t.Optional(
      t.UnionEnum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'], {
        description: 'Indicates whether the entity type can be automatically expanded.',
        default: undefined,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the entity type, unique within the agent.',
      }),
    ),
    enableFuzzyExtraction: t.Optional(
      t.Boolean({ description: 'Enables fuzzy entity extraction during classification.' }),
    ),
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema, {
        description: 'The collection of entity entries associated with the entity type.',
      }),
    ),
    excludedPhrases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema, {
        description:
          "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'], {
        description: 'Required. Indicates the kind of entity type.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
      }),
    ),
    redact: t.Optional(
      t.Boolean({
        description:
          'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
      }),
    ),
  },
  {
    description:
      'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = t.Object(
  {
    isControlGroup: t.Optional(
      t.Boolean({ description: 'Whether the variant is for the control group.' }),
    ),
    trafficAllocation: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  { description: 'A single flow version with specified traffic allocation.' },
)

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = t.Object(
  {
    variants: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema, {
        description: 'A list of flow version variants.',
      }),
    ),
  },
  { description: 'A list of flow version variants.' },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = t.Object(
  {
    condition: t.Optional(
      t.String({
        description:
          'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    versionVariants: t.Optional(GoogleCloudDialogflowCxV3beta1VersionVariantsSchema),
  },
  { description: 'Definition of the experiment.' },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = t.Object(
  {
    confidenceLevel: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
      }),
    ),
    lowerBound: t.Optional(
      t.Number({ format: 'double', description: 'Lower bound of the interval.' }),
    ),
    ratio: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The percent change between an experiment metric's value and the value for its control.",
      }),
    ),
    upperBound: t.Optional(
      t.Number({ format: 'double', description: 'Upper bound of the interval.' }),
    ),
  },
  {
    description:
      'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = t.Object(
  {
    confidenceInterval: t.Optional(
      GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema,
    ),
    count: t.Optional(t.Number({ format: 'double', description: 'Count value of a metric.' })),
    countType: t.Optional(
      t.UnionEnum(
        [
          'COUNT_TYPE_UNSPECIFIED',
          'TOTAL_NO_MATCH_COUNT',
          'TOTAL_TURN_COUNT',
          'AVERAGE_TURN_COUNT',
        ],
        {
          description:
            'Count-based metric type. Only one of type or count_type is specified in each Metric.',
          default: undefined,
        },
      ),
    ),
    ratio: t.Optional(t.Number({ format: 'double', description: 'Ratio value of a metric.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'METRIC_UNSPECIFIED',
          'CONTAINED_SESSION_NO_CALLBACK_RATE',
          'LIVE_AGENT_HANDOFF_RATE',
          'CALLBACK_SESSION_RATE',
          'ABANDONED_SESSION_RATE',
          'SESSION_END_RATE',
        ],
        {
          description:
            'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Metric and corresponding confidence intervals.' },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = t.Object(
  {
    metrics: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema, {
        description: 'The metrics and corresponding confidence intervals in the inference result.',
      }),
    ),
    sessionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of sessions that were allocated to this version.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  { description: 'Version variant and associated metrics.' },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = t.Object(
  {
    lastUpdateTime: t.Optional(
      t.String({
        description:
          "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
      }),
    ),
    versionMetrics: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema, {
        description: 'Version variants and metrics.',
      }),
    ),
  },
  {
    description:
      'The inference result which includes an objective metric to optimize and the confidence interval.',
  },
)

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The name of the rollout step;' })),
    minDuration: t.Optional(
      t.String({
        description:
          'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
      }),
    ),
    trafficPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
      }),
    ),
  },
  { description: 'A single rollout step with specified traffic allocation.' },
)

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = t.Object(
  {
    failureCondition: t.Optional(
      t.String({
        description:
          'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    rolloutCondition: t.Optional(
      t.String({
        description:
          'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    rolloutSteps: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema, {
        description:
          'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
      }),
    ),
  },
  { description: 'The configuration for auto rollout.' },
)

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = t.Object(
  {
    startTime: t.Optional(t.String({ description: 'Start time of the current step.' })),
    step: t.Optional(t.String({ description: 'Display name of the current auto rollout step.' })),
    stepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the current step in the auto rollout steps list.',
      }),
    ),
  },
  { description: 'State of the auto-rollout process.' },
)

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = t.Object(
  {
    updateTime: t.Optional(t.String({ description: 'Update time of the variants.' })),
    versionVariants: t.Optional(GoogleCloudDialogflowCxV3beta1VersionVariantsSchema),
  },
  { description: 'The history of variants update.' },
)

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Creation time of this experiment.' })),
    definition: t.Optional(GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema),
    description: t.Optional(
      t.String({ description: 'The human-readable description of the experiment.' }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
      }),
    ),
    endTime: t.Optional(t.String({ description: 'End time of this experiment.' })),
    experimentLength: t.Optional(
      t.String({
        description:
          'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
      }),
    ),
    lastUpdateTime: t.Optional(t.String({ description: 'Last update time of this experiment.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
      }),
    ),
    result: t.Optional(GoogleCloudDialogflowCxV3beta1ExperimentResultSchema),
    rolloutConfig: t.Optional(GoogleCloudDialogflowCxV3beta1RolloutConfigSchema),
    rolloutFailureReason: t.Optional(
      t.String({
        description:
          'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
      }),
    ),
    rolloutState: t.Optional(GoogleCloudDialogflowCxV3beta1RolloutStateSchema),
    startTime: t.Optional(t.String({ description: 'Start time of this experiment.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DRAFT', 'RUNNING', 'DONE', 'ROLLOUT_FAILED'], {
        description:
          'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
        default: undefined,
      }),
    ),
    variantsHistory: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema, {
        description: 'The history of updates to the experiment variants.',
      }),
    ),
  },
  { description: 'Represents an experiment in an environment.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = t.Object(
  {
    agentUri: t.Optional(
      t.String({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    dataFormat: t.Optional(
      t.UnionEnum(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON_PACKAGE'], {
        description:
          'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
        default: undefined,
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
  },
  { description: 'The request message for Agents.ExportAgent.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = t.Object(
  {
    agentContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      }),
    ),
  },
  { description: 'The response message for Agents.ExportAgent.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = t.Object(
  {
    flowUri: t.Optional(
      t.String({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    includeReferencedFlows: t.Optional(
      t.Boolean({
        description: 'Optional. Whether to export flows referenced by the specified flow.',
      }),
    ),
  },
  { description: 'The request message for Flows.ExportFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = t.Object(
  {
    flowContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      }),
    ),
  },
  { description: 'The response message for Flows.ExportFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = t.Object(
  {
    dataFormat: t.Optional(
      t.UnionEnum(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON'], {
        description:
          'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
        default: undefined,
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
      }),
    ),
    gcsUri: t.Optional(
      t.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
  },
  { description: 'The request message for TestCases.ExportTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ExportTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = t.Object(
  {
    persistParameterChanges: t.Optional(
      t.Boolean({ description: 'Persist session parameter changes from `query_params`.' }),
    ),
    queryInput: t.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    queryParams: t.Optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
  },
  { description: 'Request of MatchIntent.' },
)

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = t.Object(
  {
    match: t.Optional(GoogleCloudDialogflowCxV3beta1MatchSchema),
    matchIntentRequest: t.Optional(GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema),
    outputAudioConfig: t.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
  },
  { description: 'Request of FulfillIntent' },
)

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = t.Object(
  {
    outputAudio: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      }),
    ),
    outputAudioConfig: t.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryResult: t.Optional(GoogleCloudDialogflowCxV3beta1QueryResultSchema),
    responseId: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      }),
    ),
  },
  { description: 'Response of FulfillIntent' },
)

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for ImportDocuments operation.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  { description: 'Response message for Documents.ImportDocuments.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = t.Object(
  {
    flowContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: t.Optional(
      t.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    importOption: t.Optional(
      t.UnionEnum(['IMPORT_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK'], {
        description: 'Flow import mode. If not specified, `KEEP` is assumed.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request message for Flows.ImportFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = t.Object(
  {
    flow: t.Optional(
      t.String({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
  },
  { description: 'The response message for Flows.ImportFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = t.Object(
  {
    flow: t.Optional(
      t.String({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    page: t.Optional(
      t.String({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    trackingParameters: t.Optional(
      t.Array(t.String(), {
        description: 'Session parameters to be compared when calculating differences.',
      }),
    ),
  },
  { description: 'Represents configurations for a test case.' },
)

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = t.Object(
  {
    creationTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When the test was created.', readOnly: true }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      }),
    ),
    lastTestResult: t.Optional(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      }),
    ),
    notes: t.Optional(
      t.String({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      }),
    ),
    testCaseConversationTurns: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema, {
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      }),
    ),
    testConfig: t.Optional(GoogleCloudDialogflowCxV3beta1TestConfigSchema),
  },
  { description: 'Represents a test case.' },
)

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = t.Object(
  {
    status: t.Optional(GoogleRpcStatusSchema),
    testCase: t.Optional(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
  },
  { description: 'Error info for importing a test.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema, {
        description: 'Errors for failed test cases.',
      }),
    ),
  },
  { description: 'Metadata returned for the TestCases.ImportTestCases long running operation.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = t.Object(
  {
    content: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: t.Optional(
      t.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
  },
  { description: 'The request message for TestCases.ImportTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ImportTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = t.Object(
  {
    agents: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1AgentSchema, {
        description:
          'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Agents.ListAgents.' },
)

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = t.Object(
  {
    changelogs: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ChangelogSchema, {
        description:
          'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Changelogs.ListChangelogs.' },
)

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = t.Object(
  {
    continuousTestResults: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema, {
        description: 'The list of continuous test results.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Environments.ListTestCaseResults.' },
)

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = t.Object(
  {
    deployments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1DeploymentSchema, {
        description:
          "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Deployments.ListDeployments.' },
)

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = t.Object(
  {
    entityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EntityTypeSchema, {
        description:
          'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for EntityTypes.ListEntityTypes.' },
)

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema, {
        description:
          "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Environments.ListEnvironments.' },
)

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = t.Object(
  {
    experiments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ExperimentSchema, {
        description:
          "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Experiments.ListExperiments.' },
)

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = t.Object(
  {
    flows: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1FlowSchema, {
        description:
          'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Flows.ListFlows.' },
)

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = t.Object(
  {
    intents: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1IntentSchema, {
        description:
          'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Intents.ListIntents.' },
)

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    pages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1PageSchema, {
        description:
          'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  { description: 'The response message for Pages.ListPages.' },
)

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema = t.Object(
  {
    audioExportPattern: t.Optional(
      t.String({ description: 'Filename pattern for exported audio.' }),
    ),
    audioFormat: t.Optional(
      t.UnionEnum(['AUDIO_FORMAT_UNSPECIFIED', 'MULAW', 'MP3', 'OGG'], {
        description: 'File format for exported audio file. Currently only in telephony recordings.',
        default: undefined,
      }),
    ),
    enableAudioRedaction: t.Optional(
      t.Boolean({ description: 'Enable audio redaction if it is true.' }),
    ),
    gcsBucket: t.Optional(
      t.String({
        description:
          'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
      }),
    ),
  },
  { description: 'Settings for exporting audio.' },
)

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema = t.Object(
  {
    enableInsightsExport: t.Optional(
      t.Boolean({
        description:
          'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
      }),
    ),
  },
  {
    description:
      'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
  },
)

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = t.Object(
  {
    audioExportSettings: t.Optional(
      GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
    ),
    deidentifyTemplate: t.Optional(
      t.String({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human-readable name of the security settings, unique within the location.',
      }),
    ),
    insightsExportSettings: t.Optional(
      GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
    ),
    inspectTemplate: t.Optional(
      t.String({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
      }),
    ),
    purgeDataTypes: t.Optional(
      t.Array(
        t.UnionEnum(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY'], { default: undefined }),
        { description: 'List of types of data to remove when retention settings triggers purge.' },
      ),
    ),
    redactionScope: t.Optional(
      t.UnionEnum(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE'], {
        description:
          'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
        default: undefined,
      }),
    ),
    redactionStrategy: t.Optional(
      t.UnionEnum(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE'], {
        description: 'Strategy that defines how we do redaction.',
        default: undefined,
      }),
    ),
    retentionWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
      }),
    ),
  },
  {
    description:
      'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
  },
)

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    securitySettings: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema, {
        description: 'The list of security settings.',
      }),
    ),
  },
  { description: 'The response message for SecuritySettings.ListSecuritySettings.' },
)

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sessionEntityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema, {
        description:
          'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  { description: 'The response message for SessionEntityTypes.ListSessionEntityTypes.' },
)

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    testCaseResults: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema, {
        description: 'The list of test case results.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ListTestCaseResults.' },
)

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    testCases: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestCaseSchema, {
        description:
          'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  { description: 'The response message for TestCases.ListTestCases.' },
)

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    transitionRouteGroups: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema, {
        description:
          "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
  },
  { description: 'The response message for TransitionRouteGroups.ListTransitionRouteGroups.' },
)

export const GoogleCloudDialogflowCxV3beta1VersionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Create time of the version.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The human-readable name of the version. Limit of 64 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
      }),
    ),
    nluSettings: t.ReadonlyOptional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'], {
        description:
          'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a version of a flow.' },
)

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    versions: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1VersionSchema, {
        description:
          "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
  },
  { description: 'The response message for Versions.ListVersions.' },
)

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    webhooks: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema, {
        description:
          'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  { description: 'The response message for Webhooks.ListWebhooks.' },
)

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = t.Object(
  {
    allowOverrideAgentResources: t.Optional(
      t.Boolean({
        description:
          "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
      }),
    ),
  },
  { description: 'The request message for Versions.LoadVersion.' },
)

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema, {
        description:
          'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response message for Environments.LookupEnvironmentHistory.' },
)

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = t.Object(
  {
    currentPage: t.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    matches: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1MatchSchema, {
        description:
          'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: t.Optional(
      t.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: t.Optional(
      t.String({
        description:
          'If an event was provided as input, this field will contain a copy of the event name.',
      }),
    ),
    triggerIntent: t.Optional(
      t.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  { description: 'Response of MatchIntent.' },
)

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      }),
    ),
    justCollected: t.Optional(
      t.Boolean({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      }),
    ),
    required: t.Optional(
      t.Boolean({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED'], {
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Represents parameter information.' },
)

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = t.Object(
  {
    parameterInfo: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema, {
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      }),
    ),
  },
  { description: 'Represents form information.' },
)

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = t.Object(
  {
    currentPage: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      }),
    ),
    formInfo: t.Optional(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema),
  },
  { description: 'Represents page information communicated to and from the webhook.' },
)

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for ReloadDocument operation.' },
)

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = t.Object(
  {
    agentContent: t.Optional(
      t.String({ format: 'byte', description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: t.Optional(
      t.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    restoreOption: t.Optional(
      t.UnionEnum(['RESTORE_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK'], {
        description: 'Agent restore mode. If not specified, `KEEP` is assumed.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request message for Agents.RestoreAgent.' },
)

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  {
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  },
)

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = t.Object(
  {},
  { description: 'The request message for Environments.RunContinuousTest.' },
)

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = t.Object(
  { continuousTestResult: t.Optional(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema) },
  { description: 'The response message for Environments.RunContinuousTest.' },
)

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  },
)

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = t.Object(
  {
    environment: t.Optional(
      t.String({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
  },
  { description: 'The request message for TestCases.RunTestCase.' },
)

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = t.Object(
  { result: t.Optional(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema) },
  { description: 'The response message for TestCases.RunTestCase.' },
)

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      }),
    ),
    session: t.Optional(
      t.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      }),
    ),
  },
  { description: 'Represents session information communicated to and from the webhook.' },
)

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = t.Object(
  {},
  { description: 'The request message for Experiments.StartExperiment.' },
)

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = t.Object(
  {},
  { description: 'The request message for Experiments.StopExperiment.' },
)

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = t.Object(
  {},
  { description: 'The request message for Flows.TrainFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for UpdateDocument operation.' },
)

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({ description: "If not specified, the agent's default language is used." }),
    ),
  },
  { description: 'The request message for Agents.ValidateAgent.' },
)

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({ description: "If not specified, the agent's default language is used." }),
    ),
  },
  { description: 'The request message for Flows.ValidateFlow.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = t.Object(
  {
    tag: t.Optional(
      t.String({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      }),
    ),
  },
  { description: 'Represents fulfillment information communicated to the webhook.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema =
  t.Object(
    {
      originalValue: t.Optional(
        t.String({
          description: 'Always present. Original text value extracted from user utterance.',
        }),
      ),
      resolvedValue: t.Optional(t.Unknown()),
    },
    { description: 'Represents a value for an intent parameter.' },
  )

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Always present. The display name of the last matched intent.' }),
    ),
    lastMatchedIntent: t.Optional(
      t.String({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: t.Optional(
      t.Record(
        t.String(),
        GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
        {
          description:
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
        },
      ),
    ),
  },
  { description: 'Represents intent information communicated to the webhook.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  { description: 'Represents the result of sentiment analysis.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = t.Object(
  {
    detectIntentResponseId: t.Optional(
      t.String({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      }),
    ),
    dtmfDigits: t.Optional(
      t.String({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      }),
    ),
    fulfillmentInfo: t.Optional(GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema),
    intentInfo: t.Optional(GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema),
    languageCode: t.Optional(
      t.String({ description: 'The language code specified in the original request.' }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      }),
    ),
    pageInfo: t.Optional(GoogleCloudDialogflowCxV3beta1PageInfoSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Custom data set in QueryParameters.payload.',
      }),
    ),
    sentimentAnalysisResult: t.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema,
    ),
    sessionInfo: t.Optional(GoogleCloudDialogflowCxV3beta1SessionInfoSchema),
    text: t.Optional(
      t.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: t.Optional(
      t.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: t.Optional(
      t.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: t.Optional(
      t.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  },
)

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = t.Object(
  {
    mergeBehavior: t.Optional(
      t.UnionEnum(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE'], {
        description: 'Merge behavior for `messages`.',
        default: undefined,
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
  },
  { description: 'Represents a fulfillment response to the user.' },
)

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = t.Object(
  {
    fulfillmentResponse: t.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema,
    ),
    pageInfo: t.Optional(GoogleCloudDialogflowCxV3beta1PageInfoSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Value to append directly to QueryResult.webhook_payloads.',
      }),
    ),
    sessionInfo: t.Optional(GoogleCloudDialogflowCxV3beta1SessionInfoSchema),
    targetFlow: t.Optional(
      t.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: t.Optional(
      t.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
  },
  { description: 'The response message for a webhook call.' },
)

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = t.Object(
  {
    entityType: t.Optional(
      t.String({
        description:
          'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      }),
    ),
    formattedValue: t.Optional(t.Unknown()),
    text: t.Optional(
      t.String({ description: 'A part of a message possibly annotated with an entity.' }),
    ),
  },
  {
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  },
)

export const GoogleCloudDialogflowV2ArticleAnswerSchema = t.Object(
  {
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    snippets: t.Optional(t.Array(t.String(), { description: 'Article snippets.' })),
    title: t.Optional(t.String({ description: 'The article title.' })),
    uri: t.Optional(t.String({ description: 'The article URI.' })),
  },
  { description: 'Represents article answer.' },
)

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = t.Object(
  {
    trainingModelType: t.Optional(
      t.UnionEnum(
        ['MODEL_TYPE_UNSPECIFIED', 'SMART_REPLY_DUAL_ENCODER_MODEL', 'SMART_REPLY_BERT_MODEL'],
        {
          description:
            'Optional. Type of the article suggestion model. If not provided, model_type is used.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Metadata for article suggestion models.' },
)

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = t.Object(
  {
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  { description: 'An **entity entry** for an associated entity type.' },
)

export const GoogleCloudDialogflowV2EntityTypeSchema = t.Object(
  {
    autoExpansionMode: t.Optional(
      t.UnionEnum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'], {
        description: 'Optional. Indicates whether the entity type can be automatically expanded.',
        default: undefined,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of the entity type.' })),
    enableFuzzyExtraction: t.Optional(
      t.Boolean({
        description: 'Optional. Enables fuzzy entity extraction during classification.',
      }),
    ),
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema, {
        description: 'Optional. The collection of entity entries associated with the entity type.',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'], {
        description: 'Required. Indicates the kind of entity type.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
      }),
    ),
  },
  {
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = t.Object(
  {
    entityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowV2EntityTypeSchema, {
        description: 'The collection of updated or created entity types.',
      }),
    ),
  },
  { description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' },
)

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = t.Object(
  {
    followupIntentName: t.Optional(
      t.String({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    parentFollowupIntentName: t.Optional(
      t.String({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      }),
    ),
  },
  { description: 'Represents a single followup intent in the chain.' },
)

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = t.Object(
  { uri: t.Optional(t.String({ description: 'Required. The HTTP or HTTPS scheme URI.' })) },
  { description: 'Opens the given URI.' },
)

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = t.Object(
  {
    openUriAction: t.Optional(
      GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema,
    ),
    title: t.Optional(t.String({ description: 'Required. The title of the button.' })),
  },
  { description: 'The button object that appears at the bottom of a card.' },
)

export const GoogleCloudDialogflowV2IntentMessageImageSchema = t.Object(
  {
    accessibilityText: t.Optional(
      t.String({
        description:
          'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
      }),
    ),
    imageUri: t.Optional(t.String({ description: 'Optional. The public URI to an image file.' })),
  },
  { description: 'The image response message.' },
)

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    formattedText: t.Optional(
      t.String({ description: 'Required, unless image is present. The body text of the card.' }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    subtitle: t.Optional(t.String({ description: 'Optional. The subtitle of the card.' })),
    title: t.Optional(t.String({ description: 'Optional. The title of the card.' })),
  },
  { description: 'The basic card message. Useful for displaying information.' },
)

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  t.Object(
    {
      url: t.Optional(t.String({ description: 'Required. URL' })),
      urlTypeHint: t.Optional(
        t.UnionEnum(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT'], {
          description:
            'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
          default: undefined,
        }),
      ),
    },
    { description: 'Actions on Google action to open a given url.' },
  )

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  t.Object(
    {
      description: t.Optional(
        t.String({
          description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
        }),
      ),
      footer: t.Optional(
        t.String({
          description:
            'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
        }),
      ),
      image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
      openUriAction: t.Optional(
        GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
      ),
      title: t.Optional(
        t.String({
          description: 'Required. Title of the carousel item. Maximum of two lines of text.',
        }),
      ),
    },
    { description: 'Browsing carousel tile' },
  )

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = t.Object(
  {
    imageDisplayOptions: t.Optional(
      t.UnionEnum(
        ['IMAGE_DISPLAY_OPTIONS_UNSPECIFIED', 'GRAY', 'WHITE', 'CROPPED', 'BLURRED_BACKGROUND'],
        {
          description:
            'Optional. Settings for displaying the image. Applies to every image in items.',
          default: undefined,
        },
      ),
    ),
    items: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema, {
        description:
          'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
      }),
    ),
  },
  {
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  },
)

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = t.Object(
  {
    postback: t.Optional(
      t.String({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Optional. The text to show on the button.' })),
  },
  { description: 'Contains information about a button.' },
)

export const GoogleCloudDialogflowV2IntentMessageCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    imageUri: t.Optional(
      t.String({ description: 'Optional. The public URI to an image file for the card.' }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. The subtitle of the card.' })),
    title: t.Optional(t.String({ description: 'Optional. The title of the card.' })),
  },
  { description: 'The card response message.' },
)

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      }),
    ),
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      }),
    ),
  },
  { description: 'Additional info about the select item for when it is triggered in a dialog.' },
)

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Optional. The body text of the card.' })),
    image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    info: t.Optional(GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema),
    title: t.Optional(t.String({ description: 'Required. Title of the carousel item.' })),
  },
  { description: 'An item in the carousel.' },
)

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema, {
        description: 'Required. Carousel items.',
      }),
    ),
  },
  { description: 'The card for presenting a carousel of options to select from.' },
)

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = t.Object(
  {
    destinationName: t.Optional(
      t.String({ description: 'Required. The name of the app or site this chip is linking to.' }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      }),
    ),
  },
  {
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  },
)

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. The main text describing the item.' }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    info: t.Optional(GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema),
    title: t.Optional(t.String({ description: 'Required. The title of the list item.' })),
  },
  { description: 'An item in the list.' },
)

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema, {
        description: 'Required. List items.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. Subtitle of the list.' })),
    title: t.Optional(t.String({ description: 'Optional. The overall title of the list.' })),
  },
  { description: 'The card for presenting a list of options to select from.' },
)

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema = t.Object(
  {
    contentUrl: t.Optional(t.String({ description: 'Required. Url where the media is stored.' })),
    description: t.Optional(t.String({ description: 'Optional. Description of media card.' })),
    icon: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    largeImage: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    name: t.Optional(t.String({ description: 'Required. Name of media card.' })),
  },
  { description: 'Response media object for media content card.' },
)

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = t.Object(
  {
    mediaObjects: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema, {
        description: 'Required. List of media objects.',
      }),
    ),
    mediaType: t.Optional(
      t.UnionEnum(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO'], {
        description: 'Optional. What type of media is the content (ie "audio").',
        default: undefined,
      }),
    ),
  },
  { description: 'The media content card for Actions on Google.' },
)

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = t.Object(
  {
    quickReplies: t.Optional(
      t.Array(t.String(), { description: 'Optional. The collection of quick replies.' }),
    ),
    title: t.Optional(
      t.String({ description: 'Optional. The title of the collection of quick replies.' }),
    ),
  },
  { description: 'The quick replies response message.' },
)

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = t.Object(
  {
    displayText: t.Optional(t.String({ description: 'Optional. The text to display.' })),
    ssml: t.Optional(
      t.String({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      }),
    ),
    textToSpeech: t.Optional(
      t.String({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      }),
    ),
  },
  { description: 'The simple response message containing speech or text.' },
)

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = t.Object(
  {
    simpleResponses: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema, {
        description: 'Required. The list of simple responses.',
      }),
    ),
  },
  {
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  },
)

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = t.Object(
  {
    title: t.Optional(
      t.String({ description: 'Required. The text shown the in the suggestion chip.' }),
    ),
  },
  {
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  },
)

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = t.Object(
  {
    suggestions: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageSuggestionSchema, {
        description: 'Required. The list of suggested replies.',
      }),
    ),
  },
  { description: 'The collection of suggestions.' },
)

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = t.Object(
  {
    header: t.Optional(t.String({ description: 'Required. Column heading.' })),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING'], {
        description: 'Optional. Defines text alignment for all cells in this column.',
        default: undefined,
      }),
    ),
  },
  { description: 'Column properties for TableCard.' },
)

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = t.Object(
  { text: t.Optional(t.String({ description: 'Required. Text in this cell.' })) },
  { description: 'Cell of TableCardRow.' },
)

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = t.Object(
  {
    cells: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema, {
        description: 'Optional. List of cells that make up this row.',
      }),
    ),
    dividerAfter: t.Optional(
      t.Boolean({ description: 'Optional. Whether to add a visual divider after this row.' }),
    ),
  },
  { description: 'Row of TableCard.' },
)

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema, {
        description: 'Optional. List of buttons for the card.',
      }),
    ),
    columnProperties: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema, {
        description: 'Optional. Display properties for the columns in this table.',
      }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    rows: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema, {
        description: 'Optional. Rows in this table of data.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. Subtitle to the title.' })),
    title: t.Optional(t.String({ description: 'Required. Title of the card.' })),
  },
  { description: 'Table card for Actions on Google.' },
)

export const GoogleCloudDialogflowV2IntentMessageTextSchema = t.Object(
  {
    text: t.Optional(
      t.Array(t.String(), { description: "Optional. The collection of the agent's responses." }),
    ),
  },
  { description: 'The text response message.' },
)

export const GoogleCloudDialogflowV2IntentMessageSchema = t.Object(
  {
    basicCard: t.Optional(GoogleCloudDialogflowV2IntentMessageBasicCardSchema),
    browseCarouselCard: t.Optional(GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema),
    card: t.Optional(GoogleCloudDialogflowV2IntentMessageCardSchema),
    carouselSelect: t.Optional(GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema),
    image: t.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    linkOutSuggestion: t.Optional(GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema),
    listSelect: t.Optional(GoogleCloudDialogflowV2IntentMessageListSelectSchema),
    mediaContent: t.Optional(GoogleCloudDialogflowV2IntentMessageMediaContentSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'A custom platform-specific response.' }),
    ),
    platform: t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_UNSPECIFIED',
          'FACEBOOK',
          'SLACK',
          'TELEGRAM',
          'KIK',
          'SKYPE',
          'LINE',
          'VIBER',
          'ACTIONS_ON_GOOGLE',
          'GOOGLE_HANGOUTS',
        ],
        {
          description: 'Optional. The platform that this message is intended for.',
          default: undefined,
        },
      ),
    ),
    quickReplies: t.Optional(GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema),
    simpleResponses: t.Optional(GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema),
    suggestions: t.Optional(GoogleCloudDialogflowV2IntentMessageSuggestionsSchema),
    tableCard: t.Optional(GoogleCloudDialogflowV2IntentMessageTableCardSchema),
    text: t.Optional(GoogleCloudDialogflowV2IntentMessageTextSchema),
  },
  {
    description:
      'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
  },
)

export const GoogleCloudDialogflowV2ContextSchema = t.Object(
  {
    lifespanCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  },
)

export const GoogleCloudDialogflowV2IntentParameterSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of the parameter.' })),
    entityTypeDisplayName: t.Optional(
      t.String({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      }),
    ),
    isList: t.Optional(
      t.Boolean({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      }),
    ),
    mandatory: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The unique identifier of this parameter.' })),
    prompts: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      }),
    ),
  },
  { description: 'Represents intent parameters.' },
)

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      }),
    ),
    entityType: t.Optional(
      t.String({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. The text for this part.' })),
    userDefined: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      }),
    ),
  },
  { description: 'Represents a part of a training phrase.' },
)

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Output only. The unique identifier of this training phrase.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      }),
    ),
    timesAddedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE'], {
        description: 'Required. The type of the training phrase.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents an example that the agent is trained on.' },
)

export const GoogleCloudDialogflowV2IntentSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      }),
    ),
    defaultResponsePlatforms: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PLATFORM_UNSPECIFIED',
            'FACEBOOK',
            'SLACK',
            'TELEGRAM',
            'KIK',
            'SKYPE',
            'LINE',
            'VIBER',
            'ACTIONS_ON_GOOGLE',
            'GOOGLE_HANGOUTS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
        },
      ),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of this intent.' })),
    endInteraction: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      }),
    ),
    followupIntentInfo: t.ReadonlyOptional(
      t.Array(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema, {
        description:
          'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      }),
    ),
    inputContextNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    isFallback: t.Optional(
      t.Boolean({ description: 'Optional. Indicates whether this is a fallback intent.' }),
    ),
    liveAgentHandoff: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      }),
    ),
    mlDisabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentParameterSchema, {
        description: 'Optional. The collection of parameters associated with the intent.',
      }),
    ),
    parentFollowupIntentName: t.Optional(
      t.String({
        description:
          'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    resetContexts: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      }),
    ),
    rootFollowupIntentName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
        readOnly: true,
      }),
    ),
    trainingPhrases: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentTrainingPhraseSchema, {
        description: 'Optional. The collection of examples that the agent is trained on.',
      }),
    ),
    webhookState: t.Optional(
      t.UnionEnum(
        [
          'WEBHOOK_STATE_UNSPECIFIED',
          'WEBHOOK_STATE_ENABLED',
          'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
        ],
        {
          description: 'Optional. Indicates whether webhooks are enabled for the intent.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  },
)

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = t.Object(
  {
    intents: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentSchema, {
        description: 'The collection of updated or created intents.',
      }),
    ),
  },
  { description: 'The response message for Intents.BatchUpdateIntents.' },
)

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema = t.Object(
  {
    conversationProfile: t.Optional(
      t.String({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
        description:
          'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
        default: undefined,
      }),
    ),
    suggestionFeatureType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY'], {
        description: 'Required. The type of the suggestion feature to remove.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.' },
)

export const GoogleCloudDialogflowV2MessageAnnotationSchema = t.Object(
  {
    containEntities: t.Optional(
      t.Boolean({ description: 'Indicates whether the text message contains entities.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowV2AnnotatedMessagePartSchema, {
        description:
          'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      }),
    ),
  },
  { description: 'Represents the result of annotation for the message.' },
)

export const GoogleCloudDialogflowV2SentimentSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  },
)

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = t.Object(
  { queryTextSentiment: t.Optional(GoogleCloudDialogflowV2SentimentSchema) },
  {
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  },
)

export const GoogleCloudDialogflowV2MessageSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'Required. The message content.' })),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageAnnotation: t.ReadonlyOptional(GoogleCloudDialogflowV2MessageAnnotationSchema),
    name: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    participant: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      }),
    ),
    participantRole: t.ReadonlyOptional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
        description: 'Output only. The role of the participant.',
        readOnly: true,
        default: undefined,
      }),
    ),
    sendTime: t.Optional(
      t.String({ description: 'Optional. The time when the message was sent.' }),
    ),
    sentimentAnalysis: t.ReadonlyOptional(GoogleCloudDialogflowV2SentimentAnalysisResultSchema),
  },
  { description: 'Represents a message posted into a conversation.' },
)

export const GoogleCloudDialogflowV2ConversationEventSchema = t.Object(
  {
    conversation: t.Optional(
      t.String({
        description:
          'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    errorStatus: t.Optional(GoogleRpcStatusSchema),
    newMessagePayload: t.Optional(GoogleCloudDialogflowV2MessageSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'CONVERSATION_STARTED',
          'CONVERSATION_FINISHED',
          'HUMAN_INTERVENTION_NEEDED',
          'NEW_MESSAGE',
          'UNRECOVERABLE_ERROR',
        ],
        {
          description: 'The type of the event that this notification refers to.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  },
)

export const GoogleCloudDialogflowV2InputDatasetSchema = t.Object(
  {
    dataset: t.Optional(
      t.String({
        description:
          'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
  },
  { description: 'InputDataset used to create model or do evaluation. NextID:5' },
)

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = t.Object(
  {
    trainingModelType: t.Optional(
      t.UnionEnum(
        ['MODEL_TYPE_UNSPECIFIED', 'SMART_REPLY_DUAL_ENCODER_MODEL', 'SMART_REPLY_BERT_MODEL'],
        {
          description:
            'Optional. Type of the smart reply model. If not provided, model_type is used.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Metadata for smart reply models.' },
)

export const GoogleCloudDialogflowV2ConversationModelSchema = t.Object(
  {
    articleSuggestionModelMetadata: t.Optional(
      GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Creation time of this model.', readOnly: true }),
    ),
    datasets: t.Optional(
      t.Array(GoogleCloudDialogflowV2InputDatasetSchema, {
        description: 'Required. Datasets used to create model.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. The display name of the model. At most 64 bytes long.' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'ConversationModel resource name. Format: `projects//conversationModels/`',
      }),
    ),
    smartReplyModelMetadata: t.Optional(GoogleCloudDialogflowV2SmartReplyModelMetadataSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'CREATING',
          'UNDEPLOYED',
          'DEPLOYING',
          'DEPLOYED',
          'UNDEPLOYING',
          'DELETING',
          'FAILED',
          'PENDING',
        ],
        {
          description:
            'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Represents a conversation model.' },
)

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema = t.Object(
  {
    conversationDataset: t.Optional(
      t.String({
        description:
          'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
  },
  { description: 'Metadata for ConversationDatasets.' },
)

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema =
  t.Object(
    {
      conversationModel: t.Optional(
        t.String({
          description:
            'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
        }),
      ),
      conversationModelEvaluation: t.Optional(
        t.String({
          description:
            'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
        }),
      ),
      createTime: t.Optional(
        t.String({
          description:
            'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
        }),
      ),
      state: t.Optional(
        t.UnionEnum(
          ['STATE_UNSPECIFIED', 'INITIALIZING', 'RUNNING', 'CANCELLED', 'SUCCEEDED', 'FAILED'],
          { description: 'State of CreateConversationModel operation.', default: undefined },
        ),
      ),
    },
    {
      description: 'Metadata for a ConversationModels.CreateConversationModelEvaluation operation.',
    },
  )

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = t.Object(
  {
    conversationModel: t.Optional(
      t.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLED',
          'CANCELLING',
          'TRAINING',
        ],
        { description: 'State of CreateConversationModel operation.', default: undefined },
      ),
    ),
  },
  { description: 'Metadata for a ConversationModels.CreateConversationModel operation.' },
)

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema = t.Object(
  {},
  { description: 'Metadata for ConversationDatasets.' },
)

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = t.Object(
  {
    conversationModel: t.Optional(
      t.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp when delete conversation model request was created. The time is measured on server side.',
      }),
    ),
  },
  { description: 'Metadata for a ConversationModels.DeleteConversationModel operation.' },
)

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = t.Object(
  {
    conversationModel: t.Optional(
      t.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
      }),
    ),
  },
  { description: 'Metadata for a ConversationModels.DeployConversationModel operation.' },
)

export const GoogleCloudDialogflowV2EventInputSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. The unique identifier of the event.' })),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  },
)

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = t.Object(
  {
    agentContent: t.Optional(
      t.String({ format: 'byte', description: 'Zip compressed raw byte content for agent.' }),
    ),
    agentUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      }),
    ),
  },
  { description: 'The response message for Agents.ExportAgent.' },
)

export const GoogleCloudDialogflowV2GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      }),
    ),
  },
  { description: 'Google Cloud Storage location for the output.' },
)

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = t.Object(
  { exportedGcsDestination: t.Optional(GoogleCloudDialogflowV2GcsDestinationSchema) },
  { description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).' },
)

export const GoogleCloudDialogflowV2FaqAnswerSchema = t.Object(
  {
    answer: t.Optional(
      t.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    question: t.Optional(t.String({ description: 'The corresponding FAQ question.' })),
    source: t.Optional(
      t.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      }),
    ),
  },
  { description: 'Represents answer from "frequently asked questions".' },
)

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = t.Object(
  {
    articleAnswers: t.Optional(
      t.Array(GoogleCloudDialogflowV2ArticleAnswerSchema, {
        description: 'Articles ordered by score in descending order.',
      }),
    ),
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  { description: 'The response message for Participants.SuggestArticles.' },
)

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = t.Object(
  {
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    faqAnswers: t.Optional(
      t.Array(GoogleCloudDialogflowV2FaqAnswerSchema, {
        description: 'Answers extracted from FAQ documents.',
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  { description: 'The request message for Participants.SuggestFaqAnswers.' },
)

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = t.Object(
  {
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    reply: t.Optional(t.String({ description: 'The content of the reply.' })),
  },
  { description: 'Represents a smart reply answer.' },
)

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = t.Object(
  {
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    smartReplyAnswers: t.ReadonlyOptional(
      t.Array(GoogleCloudDialogflowV2SmartReplyAnswerSchema, {
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The response message for Participants.SuggestSmartReplies.' },
)

export const GoogleCloudDialogflowV2SuggestionResultSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    suggestArticlesResponse: t.Optional(GoogleCloudDialogflowV2SuggestArticlesResponseSchema),
    suggestFaqAnswersResponse: t.Optional(GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema),
    suggestSmartRepliesResponse: t.Optional(
      GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema,
    ),
  },
  {
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  },
)

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = t.Object(
  {
    conversation: t.Optional(
      t.String({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    participant: t.Optional(
      t.String({
        description:
          'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
      }),
    ),
    suggestionResults: t.Optional(
      t.Array(GoogleCloudDialogflowV2SuggestionResultSchema, {
        description: 'The suggestion results payload that this notification refers to.',
      }),
    ),
  },
  {
    description:
      'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
  },
)

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = t.Object(
  {
    conversationDataset: t.Optional(
      t.String({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp when import conversation data request was created. The time is measured on server side.',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
      }),
    ),
  },
  { description: 'Metadata for a ConversationDatasets.ImportConversationData operation.' },
)

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = t.Object(
  {
    conversationDataset: t.Optional(
      t.String({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
    importCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of conversations imported successfully.',
      }),
    ),
  },
  {
    description:
      'Response used for ConversationDatasets.ImportConversationData long running operation.',
  },
)

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  { description: 'Response message for Documents.ImportDocuments.' },
)

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = t.Object(
  {
    exportOperationMetadata: t.Optional(GoogleCloudDialogflowV2ExportOperationMetadataSchema),
    knowledgeBase: t.Optional(
      t.String({
        description: 'The name of the knowledge base interacted with during the operation.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'Output only. The current state of this operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata in google::longrunning::Operation for Knowledge operations.' },
)

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = t.Object(
  {
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      }),
    ),
  },
  {
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  },
)

export const GoogleCloudDialogflowV2QueryResultSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'The action name from the matched intent.' })),
    allRequiredParamsPresent: t.Optional(
      t.Boolean({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      }),
    ),
    cancelsSlotFilling: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      }),
    ),
    diagnosticInfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      }),
    ),
    fulfillmentMessages: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description: 'The collection of rich messages to present to the user.',
      }),
    ),
    fulfillmentText: t.Optional(
      t.String({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      }),
    ),
    intent: t.Optional(GoogleCloudDialogflowV2IntentSchema),
    intentDetectionConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
    queryText: t.Optional(
      t.String({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      }),
    ),
    sentimentAnalysisResult: t.Optional(GoogleCloudDialogflowV2SentimentAnalysisResultSchema),
    speechRecognitionConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      }),
    ),
    webhookPayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      }),
    ),
    webhookSource: t.Optional(
      t.String({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      }),
    ),
  },
  { description: 'Represents the result of conversational query or event processing.' },
)

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities associated with this session entity type.',
      }),
    ),
    entityOverrideMode: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
          'ENTITY_OVERRIDE_MODE_OVERRIDE',
          'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      }),
    ),
  },
  {
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  },
)

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema = t.Object(
  {
    conversationProfile: t.Optional(
      t.String({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
        description:
          'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
        default: undefined,
      }),
    ),
    suggestionFeatureType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY'], {
        description: 'Required. The type of the suggestion feature to add or update.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.' },
)

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema = t.Object(
  {
    conversationModel: t.Optional(
      t.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
      }),
    ),
  },
  { description: 'Metadata for a ConversationModels.UndeployConversationModel operation.' },
)

export const GoogleCloudDialogflowV2WebhookRequestSchema = t.Object(
  {
    originalDetectIntentRequest: t.Optional(
      GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema,
    ),
    queryResult: t.Optional(GoogleCloudDialogflowV2QueryResultSchema),
    responseId: t.Optional(
      t.String({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      }),
    ),
    session: t.Optional(
      t.String({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
      }),
    ),
  },
  { description: 'The request message for a webhook call.' },
)

export const GoogleCloudDialogflowV2WebhookResponseSchema = t.Object(
  {
    followupEventInput: t.Optional(GoogleCloudDialogflowV2EventInputSchema),
    fulfillmentMessages: t.Optional(
      t.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      }),
    ),
    fulfillmentText: t.Optional(
      t.String({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      }),
    ),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      }),
    ),
    sessionEntityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowV2SessionEntityTypeSchema, {
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      }),
    ),
  },
  {
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  },
)

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = t.Object(
  {
    entityType: t.Optional(
      t.String({
        description:
          'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      }),
    ),
    formattedValue: t.Optional(t.Unknown()),
    text: t.Optional(
      t.String({ description: 'Required. A part of a message possibly annotated with an entity.' }),
    ),
  },
  {
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  },
)

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = t.Object(
  {
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    snippets: t.Optional(t.Array(t.String(), { description: 'Output only. Article snippets.' })),
    title: t.Optional(t.String({ description: 'The article title.' })),
    uri: t.Optional(t.String({ description: 'The article URI.' })),
  },
  { description: 'Represents article answer.' },
)

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = t.Object(
  {
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  { description: 'An **entity entry** for an associated entity type.' },
)

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = t.Object(
  {
    autoExpansionMode: t.Optional(
      t.UnionEnum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'], {
        description: 'Optional. Indicates whether the entity type can be automatically expanded.',
        default: undefined,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of the entity type.' })),
    enableFuzzyExtraction: t.Optional(
      t.Boolean({
        description: 'Optional. Enables fuzzy entity extraction during classification.',
      }),
    ),
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema, {
        description: 'Optional. The collection of entity entries associated with the entity type.',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'], {
        description: 'Required. Indicates the kind of entity type.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
      }),
    ),
  },
  {
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = t.Object(
  {
    entityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1EntityTypeSchema, {
        description: 'The collection of updated or created entity types.',
      }),
    ),
  },
  { description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' },
)

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = t.Object(
  {
    followupIntentName: t.Optional(
      t.String({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    parentFollowupIntentName: t.Optional(
      t.String({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      }),
    ),
  },
  { description: 'Represents a single followup intent in the chain.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema = t.Object(
  { uri: t.Optional(t.String({ description: 'Required. The HTTP or HTTPS scheme URI.' })) },
  { description: 'Opens the given URI.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = t.Object(
  {
    openUriAction: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema,
    ),
    title: t.Optional(t.String({ description: 'Required. The title of the button.' })),
  },
  { description: 'The button object that appears at the bottom of a card.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = t.Object(
  {
    accessibilityText: t.Optional(
      t.String({
        description:
          'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
      }),
    ),
    imageUri: t.Optional(t.String({ description: 'Optional. The public URI to an image file.' })),
  },
  { description: 'The image response message.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    formattedText: t.Optional(
      t.String({ description: 'Required, unless image is present. The body text of the card.' }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    subtitle: t.Optional(t.String({ description: 'Optional. The subtitle of the card.' })),
    title: t.Optional(t.String({ description: 'Optional. The title of the card.' })),
  },
  { description: 'The basic card message. Useful for displaying information.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  t.Object(
    {
      url: t.Optional(t.String({ description: 'Required. URL' })),
      urlTypeHint: t.Optional(
        t.UnionEnum(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT'], {
          description:
            'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
          default: undefined,
        }),
      ),
    },
    { description: 'Actions on Google action to open a given url.' },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  t.Object(
    {
      description: t.Optional(
        t.String({
          description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
        }),
      ),
      footer: t.Optional(
        t.String({
          description:
            'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
        }),
      ),
      image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      openUriAction: t.Optional(
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
      ),
      title: t.Optional(
        t.String({
          description: 'Required. Title of the carousel item. Maximum of two lines of text.',
        }),
      ),
    },
    { description: 'Browsing carousel tile' },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = t.Object(
  {
    imageDisplayOptions: t.Optional(
      t.UnionEnum(
        ['IMAGE_DISPLAY_OPTIONS_UNSPECIFIED', 'GRAY', 'WHITE', 'CROPPED', 'BLURRED_BACKGROUND'],
        {
          description:
            'Optional. Settings for displaying the image. Applies to every image in items.',
          default: undefined,
        },
      ),
    ),
    items: t.Optional(
      t.Array(
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
        {
          description:
            'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
        },
      ),
    ),
  },
  {
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = t.Object(
  {
    postback: t.Optional(
      t.String({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Optional. The text to show on the button.' })),
  },
  { description: 'Optional. Contains information about a button.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    imageUri: t.Optional(
      t.String({ description: 'Optional. The public URI to an image file for the card.' }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. The subtitle of the card.' })),
    title: t.Optional(t.String({ description: 'Optional. The title of the card.' })),
  },
  { description: 'The card response message.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      }),
    ),
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      }),
    ),
  },
  { description: 'Additional info about the select item for when it is triggered in a dialog.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Optional. The body text of the card.' })),
    image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    info: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema),
    title: t.Optional(t.String({ description: 'Required. Title of the carousel item.' })),
  },
  { description: 'An item in the carousel.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema, {
        description: 'Required. Carousel items.',
      }),
    ),
  },
  { description: 'The card for presenting a carousel of options to select from.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = t.Object(
  {
    destinationName: t.Optional(
      t.String({ description: 'Required. The name of the app or site this chip is linking to.' }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      }),
    ),
  },
  {
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. The main text describing the item.' }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    info: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema),
    title: t.Optional(t.String({ description: 'Required. The title of the list item.' })),
  },
  { description: 'An item in the list.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema, {
        description: 'Required. List items.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. Subtitle of the list.' })),
    title: t.Optional(t.String({ description: 'Optional. The overall title of the list.' })),
  },
  { description: 'The card for presenting a list of options to select from.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema =
  t.Object(
    {
      contentUrl: t.Optional(t.String({ description: 'Required. Url where the media is stored.' })),
      description: t.Optional(t.String({ description: 'Optional. Description of media card.' })),
      icon: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      largeImage: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      name: t.Optional(t.String({ description: 'Required. Name of media card.' })),
    },
    { description: 'Response media object for media content card.' },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = t.Object(
  {
    mediaObjects: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema, {
        description: 'Required. List of media objects.',
      }),
    ),
    mediaType: t.Optional(
      t.UnionEnum(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO'], {
        description: 'Optional. What type of media is the content (ie "audio").',
        default: undefined,
      }),
    ),
  },
  { description: 'The media content card for Actions on Google.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = t.Object(
  {
    quickReplies: t.Optional(
      t.Array(t.String(), { description: 'Optional. The collection of quick replies.' }),
    ),
    title: t.Optional(
      t.String({ description: 'Optional. The title of the collection of quick replies.' }),
    ),
  },
  { description: 'The quick replies response message.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = t.Object(
  {
    fileUri: t.Optional(
      t.String({
        description:
          'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
      }),
    ),
    height: t.Optional(
      t.UnionEnum(['HEIGHT_UNSPECIFIED', 'SHORT', 'MEDIUM', 'TALL'], {
        description:
          'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
        default: undefined,
      }),
    ),
    thumbnailUri: t.Optional(
      t.String({
        description:
          "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
      }),
    ),
  },
  {
    description:
      "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  t.Object(
    {
      phoneNumber: t.Optional(
        t.String({
          description:
            'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
        }),
      ),
    },
    {
      description:
        "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
    },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  t.Object(
    { uri: t.Optional(t.String({ description: 'Required. The uri to open on the user device' })) },
    {
      description:
        "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
    },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  t.Object(
    {},
    {
      description:
        "Opens the device's location chooser so the user can pick a location to send back to the agent.",
    },
  )

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = t.Object(
  {
    dial: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema,
    ),
    openUrl: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema,
    ),
    postbackData: t.Optional(
      t.String({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
      }),
    ),
    shareLocation: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema,
    ),
    text: t.Optional(t.String({ description: 'Text to display alongside the action.' })),
  },
  {
    description:
      'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = t.Object(
  {
    postbackData: t.Optional(
      t.String({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Suggested reply text.' })),
  },
  {
    description:
      'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = t.Object(
  {
    action: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema),
    reply: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema),
  },
  {
    description:
      'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
      }),
    ),
    media: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema),
    suggestions: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema, {
        description: 'Optional. List of suggestions to include in the card.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
      }),
    ),
  },
  { description: 'Rich Business Messaging (RBM) Card content' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = t.Object(
  {
    cardContents: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema, {
        description:
          'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
      }),
    ),
    cardWidth: t.Optional(
      t.UnionEnum(['CARD_WIDTH_UNSPECIFIED', 'SMALL', 'MEDIUM'], {
        description: 'Required. The width of the cards in the carousel.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = t.Object(
  {
    cardContent: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema),
    cardOrientation: t.Optional(
      t.UnionEnum(['CARD_ORIENTATION_UNSPECIFIED', 'HORIZONTAL', 'VERTICAL'], {
        description: 'Required. Orientation of the card.',
        default: undefined,
      }),
    ),
    thumbnailImageAlignment: t.Optional(
      t.UnionEnum(['THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT'], {
        description:
          'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = t.Object(
  {
    rbmSuggestion: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema, {
        description: 'Optional. One or more suggestions to show to the user.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. Text sent and displayed to the user.' })),
  },
  { description: 'Rich Business Messaging (RBM) text response with suggestions.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = t.Object(
  {
    displayText: t.Optional(t.String({ description: 'Optional. The text to display.' })),
    ssml: t.Optional(
      t.String({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      }),
    ),
    textToSpeech: t.Optional(
      t.String({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      }),
    ),
  },
  { description: 'The simple response message containing speech or text.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = t.Object(
  {
    simpleResponses: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema, {
        description: 'Required. The list of simple responses.',
      }),
    ),
  },
  {
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = t.Object(
  {
    title: t.Optional(
      t.String({ description: 'Required. The text shown the in the suggestion chip.' }),
    ),
  },
  {
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = t.Object(
  {
    suggestions: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema, {
        description: 'Required. The list of suggested replies.',
      }),
    ),
  },
  { description: 'The collection of suggestions.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = t.Object(
  {
    header: t.Optional(t.String({ description: 'Required. Column heading.' })),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING'], {
        description: 'Optional. Defines text alignment for all cells in this column.',
        default: undefined,
      }),
    ),
  },
  { description: 'Column properties for TableCard.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = t.Object(
  { text: t.Optional(t.String({ description: 'Required. Text in this cell.' })) },
  { description: 'Cell of TableCardRow.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = t.Object(
  {
    cells: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema, {
        description: 'Optional. List of cells that make up this row.',
      }),
    ),
    dividerAfter: t.Optional(
      t.Boolean({ description: 'Optional. Whether to add a visual divider after this row.' }),
    ),
  },
  { description: 'Row of TableCard.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema, {
        description: 'Optional. List of buttons for the card.',
      }),
    ),
    columnProperties: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema, {
        description: 'Optional. Display properties for the columns in this table.',
      }),
    ),
    image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    rows: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema, {
        description: 'Optional. Rows in this table of data.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'Optional. Subtitle to the title.' })),
    title: t.Optional(t.String({ description: 'Required. Title of the card.' })),
  },
  { description: 'Table card for Actions on Google.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = t.Object(
  {
    audioUri: t.Optional(
      t.String({
        description:
          'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
      }),
    ),
  },
  { description: 'Plays audio from a file in Telephony Gateway.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema = t.Object(
  {
    ssml: t.Optional(
      t.String({
        description:
          'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
      }),
    ),
    text: t.Optional(t.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    description:
      'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
  },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.String({
        description:
          'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
      }),
    ),
  },
  { description: 'Transfers the call in Telephony Gateway.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = t.Object(
  {
    text: t.Optional(
      t.Array(t.String(), { description: "Optional. The collection of the agent's responses." }),
    ),
  },
  { description: 'The text response message.' },
)

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = t.Object(
  {
    basicCard: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema),
    browseCarouselCard: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema,
    ),
    card: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageCardSchema),
    carouselSelect: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema),
    image: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    linkOutSuggestion: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema),
    listSelect: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema),
    mediaContent: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'A custom platform-specific response.' }),
    ),
    platform: t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_UNSPECIFIED',
          'FACEBOOK',
          'SLACK',
          'TELEGRAM',
          'KIK',
          'SKYPE',
          'LINE',
          'VIBER',
          'ACTIONS_ON_GOOGLE',
          'TELEPHONY',
          'GOOGLE_HANGOUTS',
        ],
        {
          description: 'Optional. The platform that this message is intended for.',
          default: undefined,
        },
      ),
    ),
    quickReplies: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema),
    rbmCarouselRichCard: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema),
    rbmStandaloneRichCard: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema,
    ),
    rbmText: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema),
    simpleResponses: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema),
    suggestions: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema),
    tableCard: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema),
    telephonyPlayAudio: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema,
    ),
    telephonySynthesizeSpeech: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema,
    ),
    telephonyTransferCall: t.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema,
    ),
    text: t.Optional(GoogleCloudDialogflowV2beta1IntentMessageTextSchema),
  },
  { description: 'Corresponds to the `Response` field in the Dialogflow console.' },
)

export const GoogleCloudDialogflowV2beta1ContextSchema = t.Object(
  {
    lifespanCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  },
)

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of the parameter.' })),
    entityTypeDisplayName: t.Optional(
      t.String({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      }),
    ),
    isList: t.Optional(
      t.Boolean({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      }),
    ),
    mandatory: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The unique identifier of this parameter.' })),
    prompts: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      }),
    ),
  },
  { description: 'Represents intent parameters.' },
)

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      }),
    ),
    entityType: t.Optional(
      t.String({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. The text for this part.' })),
    userDefined: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      }),
    ),
  },
  { description: 'Represents a part of a training phrase.' },
)

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Output only. The unique identifier of this training phrase.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      }),
    ),
    timesAddedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE'], {
        description: 'Required. The type of the training phrase.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents an example that the agent is trained on.' },
)

export const GoogleCloudDialogflowV2beta1IntentSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      }),
    ),
    defaultResponsePlatforms: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PLATFORM_UNSPECIFIED',
            'FACEBOOK',
            'SLACK',
            'TELEGRAM',
            'KIK',
            'SKYPE',
            'LINE',
            'VIBER',
            'ACTIONS_ON_GOOGLE',
            'TELEPHONY',
            'GOOGLE_HANGOUTS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
        },
      ),
    ),
    displayName: t.Optional(t.String({ description: 'Required. The name of this intent.' })),
    endInteraction: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      }),
    ),
    followupIntentInfo: t.ReadonlyOptional(
      t.Array(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema, {
        description:
          'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      }),
    ),
    inputContextNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
      }),
    ),
    isFallback: t.Optional(
      t.Boolean({ description: 'Optional. Indicates whether this is a fallback intent.' }),
    ),
    liveAgentHandoff: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      }),
    ),
    mlDisabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      }),
    ),
    mlEnabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentParameterSchema, {
        description: 'Optional. The collection of parameters associated with the intent.',
      }),
    ),
    parentFollowupIntentName: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    resetContexts: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      }),
    ),
    rootFollowupIntentName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
        readOnly: true,
      }),
    ),
    trainingPhrases: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema, {
        description: 'Optional. The collection of examples that the agent is trained on.',
      }),
    ),
    webhookState: t.Optional(
      t.UnionEnum(
        [
          'WEBHOOK_STATE_UNSPECIFIED',
          'WEBHOOK_STATE_ENABLED',
          'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
        ],
        {
          description: 'Optional. Indicates whether webhooks are enabled for the intent.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  },
)

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = t.Object(
  {
    intents: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentSchema, {
        description: 'The collection of updated or created intents.',
      }),
    ),
  },
  { description: 'The response message for Intents.BatchUpdateIntents.' },
)

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema =
  t.Object(
    {
      conversationProfile: t.Optional(
        t.String({
          description:
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
        }),
      ),
      createTime: t.Optional(
        t.String({
          description:
            'Timestamp whe the request was created. The time is measured on server side.',
        }),
      ),
      participantRole: t.Optional(
        t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
          description:
            'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          default: undefined,
        }),
      ),
      suggestionFeatureType: t.Optional(
        t.UnionEnum(
          [
            'TYPE_UNSPECIFIED',
            'ARTICLE_SUGGESTION',
            'FAQ',
            'SMART_REPLY',
            'CONVERSATION_SUMMARIZATION',
          ],
          {
            description: 'Required. The type of the suggestion feature to remove.',
            default: undefined,
          },
        ),
      ),
    },
    { description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.' },
  )

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = t.Object(
  {
    containEntities: t.Optional(
      t.Boolean({ description: 'Required. Indicates whether the text message contains entities.' }),
    ),
    parts: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema, {
        description:
          'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      }),
    ),
  },
  { description: 'Represents the result of annotation for the message.' },
)

export const GoogleCloudDialogflowV2beta1SentimentSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  },
)

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = t.Object(
  { queryTextSentiment: t.Optional(GoogleCloudDialogflowV2beta1SentimentSchema) },
  {
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  },
)

export const GoogleCloudDialogflowV2beta1MessageSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'Required. The message content.' })),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageAnnotation: t.ReadonlyOptional(GoogleCloudDialogflowV2beta1MessageAnnotationSchema),
    name: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    participant: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      }),
    ),
    participantRole: t.ReadonlyOptional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
        description: 'Output only. The role of the participant.',
        readOnly: true,
        default: undefined,
      }),
    ),
    sendTime: t.Optional(
      t.String({ description: 'Optional. The time when the message was sent.' }),
    ),
    sentimentAnalysis: t.ReadonlyOptional(
      GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema,
    ),
  },
  { description: 'Represents a message posted into a conversation.' },
)

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = t.Object(
  {
    conversation: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    errorStatus: t.Optional(GoogleRpcStatusSchema),
    newMessagePayload: t.Optional(GoogleCloudDialogflowV2beta1MessageSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'CONVERSATION_STARTED',
          'CONVERSATION_FINISHED',
          'HUMAN_INTERVENTION_NEEDED',
          'NEW_MESSAGE',
          'UNRECOVERABLE_ERROR',
        ],
        {
          description: 'Required. The type of the event that this notification refers to.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  },
)

export const GoogleCloudDialogflowV2beta1EventInputSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. The unique identifier of the event.' })),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  },
)

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = t.Object(
  {
    agentContent: t.Optional(
      t.String({ format: 'byte', description: 'Zip compressed raw byte content for agent.' }),
    ),
    agentUri: t.Optional(
      t.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      }),
    ),
  },
  { description: 'The response message for Agents.ExportAgent.' },
)

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      }),
    ),
  },
  { description: 'Google Cloud Storage location for the output.' },
)

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = t.Object(
  { exportedGcsDestination: t.Optional(GoogleCloudDialogflowV2beta1GcsDestinationSchema) },
  { description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).' },
)

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = t.Object(
  {
    answer: t.Optional(
      t.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    question: t.Optional(t.String({ description: 'The corresponding FAQ question.' })),
    source: t.Optional(
      t.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      }),
    ),
  },
  { description: 'Represents answer from "frequently asked questions".' },
)

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = t.Object(
  {
    articleAnswers: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1ArticleAnswerSchema, {
        description: 'Output only. Articles ordered by score in descending order.',
      }),
    ),
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  { description: 'The response message for Participants.SuggestArticles.' },
)

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = t.Object(
  {
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    faqAnswers: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1FaqAnswerSchema, {
        description: 'Output only. Answers extracted from FAQ documents.',
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  { description: 'The request message for Participants.SuggestFaqAnswers.' },
)

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = t.Object(
  {
    answerRecord: t.Optional(
      t.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    reply: t.Optional(t.String({ description: 'The content of the reply.' })),
  },
  { description: 'Represents a smart reply answer.' },
)

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = t.Object(
  {
    contextSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: t.Optional(
      t.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    smartReplyAnswers: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema, {
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
      }),
    ),
  },
  { description: 'The response message for Participants.SuggestSmartReplies.' },
)

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    suggestArticlesResponse: t.Optional(GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema),
    suggestFaqAnswersResponse: t.Optional(
      GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema,
    ),
    suggestSmartRepliesResponse: t.Optional(
      GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema,
    ),
  },
  {
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  },
)

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = t.Object(
  {
    conversation: t.Optional(
      t.String({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    participant: t.Optional(
      t.String({
        description:
          'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
      }),
    ),
    suggestionResults: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1SuggestionResultSchema, {
        description:
          'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
      }),
    ),
  },
  {
    description:
      'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
  },
)

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  { description: 'Response message for Documents.ImportDocuments.' },
)

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = t.Object(
  {
    answer: t.Optional(
      t.String({
        description:
          'The piece of text from the `source` knowledge base document that answers this conversational query.',
      }),
    ),
    faqQuestion: t.Optional(
      t.String({
        description:
          'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
      }),
    ),
    matchConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
      }),
    ),
    matchConfidenceLevel: t.Optional(
      t.UnionEnum(['MATCH_CONFIDENCE_LEVEL_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH'], {
        description:
          "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
      }),
    ),
  },
  { description: 'An answer from Knowledge Connector.' },
)

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = t.Object(
  {
    answers: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema, {
        description: 'A list of answers from Knowledge Connector.',
      }),
    ),
  },
  { description: 'Represents the result of querying a Knowledge base.' },
)

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = t.Object(
  {
    exportOperationMetadata: t.Optional(GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema),
    knowledgeBase: t.Optional(
      t.String({
        description: 'The name of the knowledge base interacted with during the operation.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata in google::longrunning::Operation for Knowledge operations.' },
)

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = t.Object(
  {
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      }),
    ),
  },
  {
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  },
)

export const GoogleCloudDialogflowV2beta1QueryResultSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'The action name from the matched intent.' })),
    allRequiredParamsPresent: t.Optional(
      t.Boolean({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      }),
    ),
    cancelsSlotFilling: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      }),
    ),
    diagnosticInfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      }),
    ),
    fulfillmentMessages: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description: 'The collection of rich messages to present to the user.',
      }),
    ),
    fulfillmentText: t.Optional(
      t.String({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      }),
    ),
    intent: t.Optional(GoogleCloudDialogflowV2beta1IntentSchema),
    intentDetectionConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      }),
    ),
    knowledgeAnswers: t.Optional(GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
    queryText: t.Optional(
      t.String({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      }),
    ),
    sentimentAnalysisResult: t.Optional(GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema),
    speechRecognitionConfidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      }),
    ),
    webhookPayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      }),
    ),
    webhookSource: t.Optional(
      t.String({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      }),
    ),
  },
  { description: 'Represents the result of conversational query or event processing.' },
)

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities associated with this session entity type.',
      }),
    ),
    entityOverrideMode: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
          'ENTITY_OVERRIDE_MODE_OVERRIDE',
          'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      }),
    ),
  },
  {
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  },
)

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema =
  t.Object(
    {
      conversationProfile: t.Optional(
        t.String({
          description:
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
        }),
      ),
      createTime: t.Optional(
        t.String({
          description:
            'Timestamp whe the request was created. The time is measured on server side.',
        }),
      ),
      participantRole: t.Optional(
        t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'], {
          description:
            'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          default: undefined,
        }),
      ),
      suggestionFeatureType: t.Optional(
        t.UnionEnum(
          [
            'TYPE_UNSPECIFIED',
            'ARTICLE_SUGGESTION',
            'FAQ',
            'SMART_REPLY',
            'CONVERSATION_SUMMARIZATION',
          ],
          {
            description: 'Required. The type of the suggestion feature to add or update.',
            default: undefined,
          },
        ),
      ),
    },
    { description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.' },
  )

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = t.Object(
  {
    alternativeQueryResults: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1QueryResultSchema, {
        description: 'Alternative query results from KnowledgeService.',
      }),
    ),
    originalDetectIntentRequest: t.Optional(
      GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema,
    ),
    queryResult: t.Optional(GoogleCloudDialogflowV2beta1QueryResultSchema),
    responseId: t.Optional(
      t.String({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      }),
    ),
    session: t.Optional(
      t.String({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
      }),
    ),
  },
  { description: 'The request message for a webhook call.' },
)

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = t.Object(
  {
    endInteraction: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    followupEventInput: t.Optional(GoogleCloudDialogflowV2beta1EventInputSchema),
    fulfillmentMessages: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      }),
    ),
    fulfillmentText: t.Optional(
      t.String({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      }),
    ),
    liveAgentHandoff: t.Optional(
      t.Boolean({
        description:
          'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      }),
    ),
    payload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      }),
    ),
    sessionEntityTypes: t.Optional(
      t.Array(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema, {
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      }),
    ),
  },
  {
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  },
)

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = t.Object(
  {
    agentEscalated: t.Optional(
      t.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: t.Optional(t.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: t.Optional(
      t.Array(
        t.UnionEnum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'], {
          default: undefined,
        }),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: t.Optional(t.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: t.Optional(t.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: t.Optional(
      t.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    triggeredAbandonmentEvent: t.Optional(
      t.Boolean({
        description:
          'Whether agent has triggered the event corresponding to user abandoning the conversation.',
      }),
    ),
    userEscalated: t.Optional(
      t.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: t.Optional(
      t.Array(t.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = t.Object(
  { turnSignals: t.Optional(GoogleCloudDialogflowV3alpha1TurnSignalsSchema) },
  {
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata in google::longrunning::Operation for Knowledge operations.' },
)

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for CreateDocument operation.' },
)

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for DeleteDocument operation.' },
)

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for ImportDocuments operation.' },
)

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  { description: 'Response message for Documents.ImportDocuments.' },
)

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for ReloadDocument operation.' },
)

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = t.Object(
  {
    genericMetadata: t.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  { description: 'Metadata for UpdateDocument operation.' },
)

export const GoogleCloudLocationLocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const GoogleCloudLocationListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(GoogleCloudLocationLocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
