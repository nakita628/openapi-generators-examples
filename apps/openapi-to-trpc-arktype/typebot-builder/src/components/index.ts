import { type } from 'arktype'

export const StartSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'start'",
  label: 'string',
})

export type StartSchema = typeof StartSchema.infer

export const TextSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'text'",
  'content?': type({ 'html?': 'string', 'richText?': 'unknown[]', 'plainText?': 'string' }),
})

export type TextSchema = typeof TextSchema.infer

export const ImageSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'image'",
  'content?': type({
    'url?': 'string',
    'clickLink?': type({ 'url?': 'string', 'alt?': 'string' }),
  }),
})

export type ImageSchema = typeof ImageSchema.infer

export const VideoSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'video'",
  'content?': type({
    'url?': 'string',
    'id?': 'string',
    'type?': "'url' | 'youtube' | 'vimeo' | 'tiktok' | 'gumlet'",
    'height?': 'string | number',
    'aspectRatio?': 'string',
    'maxWidth?': 'string',
    'queryParamsStr?': 'string',
    'areControlsDisplayed?': 'boolean',
    'isAutoplayEnabled?': 'boolean',
  }),
})

export type VideoSchema = typeof VideoSchema.infer

export const EmbedSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'embed'",
  'content?': type({
    'url?': 'string',
    'height?': 'string | number',
    'waitForEvent?': type({
      'isEnabled?': 'boolean',
      'name?': 'string',
      'saveDataInVariableId?': 'string',
    }),
  }),
})

export type EmbedSchema = typeof EmbedSchema.infer

export const AudioSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'audio'",
  'content?': type({ 'url?': 'string', 'isAutoplayEnabled?': 'boolean' }),
})

export type AudioSchema = typeof AudioSchema.infer

export const TextInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'text input'",
  'options?': type({
    'labels?': type({ 'placeholder?': 'string', 'button?': 'string' }),
    'variableId?': 'string',
    'isLong?': 'boolean',
    'inputMode?': "'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'",
    'audioClip?': type({
      'isEnabled?': 'boolean',
      'saveVariableId?': 'string',
      'visibility?': "'Auto' | 'Public' | 'Private'",
    }),
    'attachments?': type({
      'isEnabled?': 'boolean',
      'saveVariableId?': 'string',
      'visibility?': "'Auto' | 'Public' | 'Private'",
    }),
  }),
})

export type TextInputSchema = typeof TextInputSchema.infer

export const EmailInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'email input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({ 'placeholder?': 'string', 'button?': 'string' }),
    'retryMessageContent?': 'string',
  }),
})

export type EmailInputSchema = typeof EmailInputSchema.infer

export const NumberInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'number input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({ 'placeholder?': 'string', 'button?': 'string' }),
    'min?': 'string | number',
    'max?': 'string | number',
    'step?': 'string | number',
    'locale?': type('string').and(/^[a-z]{2}(-[A-Z]{2})?$/),
    'style?': "'decimal' | 'currency' | 'percent' | 'unit'",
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
})

export type NumberInputSchema = typeof NumberInputSchema.infer

export const UrlInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'url input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({ 'placeholder?': 'string', 'button?': 'string' }),
    'retryMessageContent?': 'string',
  }),
})

export type UrlInputSchema = typeof UrlInputSchema.infer

export const PhoneNumberInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'phone number input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({ 'placeholder?': 'string', 'button?': 'string' }),
    'retryMessageContent?': 'string',
    'defaultCountryCode?': 'string',
  }),
})

export type PhoneNumberInputSchema = typeof PhoneNumberInputSchema.infer

export const DateInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'date input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({
      'button?': 'string',
      'from?': 'string',
      'to?': 'string',
      'separator?': type('string').describe(
        "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
      ),
    }),
    'hasTime?': 'boolean',
    'isRange?': 'boolean',
    'format?': type('string').describe(
      'Format of the string is based on Unicode Technical Standard #35',
    ),
    'min?': 'string',
    'max?': 'string',
  }),
})

export type DateInputSchema = typeof DateInputSchema.infer

export const TimeInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'time input'",
  'options?': type({
    'variableId?': 'string',
    'labels?': type({ 'button?': 'string' }),
    'format?': type('string').describe(
      'Format of the string is based on Unicode Technical Standard #35',
    ),
  }),
})

export type TimeInputSchema = typeof TimeInputSchema.infer

export const PaymentInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'payment input'",
  'options?': type({
    'variableId?': 'string',
    'provider?': "'Stripe'",
    'labels?': type({ 'button?': 'string', 'success?': 'string' }),
    'additionalInformation?': type({
      'description?': 'string',
      'name?': 'string',
      'email?': 'string',
      'phoneNumber?': 'string',
      'address?': type({
        'country?': 'string',
        'line1?': 'string',
        'line2?': 'string',
        'state?': 'string',
        'city?': 'string',
        'postalCode?': 'string',
      }),
    }),
    'credentialsId?': 'string',
    'currency?': 'string',
    'amount?': 'string',
    'retryMessageContent?': 'string',
  }),
})

export type PaymentInputSchema = typeof PaymentInputSchema.infer

export const RatingInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'rating input'",
  'options?': type({
    'variableId?': 'string',
    'buttonType?': "'Icons' | 'Numbers'",
    'length?': 'number',
    'startsAt?': 'string | number',
    'labels?': type({ 'left?': 'string', 'right?': 'string', 'button?': 'string' }),
    'customIcon?': type({ 'isEnabled?': 'boolean', 'svg?': 'string' }),
    'isOneClickSubmitEnabled?': 'boolean',
  }),
})

export type RatingInputSchema = typeof RatingInputSchema.infer

export const CardsSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'cards'",
  items: type(
    type({
      id: 'string',
      'outgoingEdgeId?': 'string',
      'options?': type({
        'displayCondition?': type({
          'isEnabled?': 'boolean',
          'condition?': type({
            'logicalOperator?': "'OR' | 'AND'",
            'comparisons?': type(
              type({
                id: 'string',
                'variableId?': 'string',
                'comparisonOperator?':
                  "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
                'value?': 'string',
              }),
            ).array(),
          }),
        }),
        'internalValue?': 'string | null',
      }),
      'imageUrl?': 'string | null',
      'title?': 'string | null',
      'description?': 'string | null',
      'paths?': type(
        type({ id: 'string', 'text?': 'string', 'outgoingEdgeId?': 'string' }),
      ).array(),
    }),
  ).array(),
  'options?': type({
    'variableId?': 'string',
    'saveResponseMapping?': type(
      type({
        'field?': "'Image URL' | 'Title' | 'Description' | 'Button' | 'Internal Value'",
        'variableId?': 'string',
      }),
    ).array(),
  }),
})

export type CardsSchema = typeof CardsSchema.infer

export const ChoiceInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'choice input'",
  items: type(
    type({
      id: 'string',
      'outgoingEdgeId?': 'string',
      'content?': 'string',
      'value?': 'string',
      'displayCondition?': type({
        'isEnabled?': 'boolean',
        'condition?': type({
          'logicalOperator?': "'OR' | 'AND'",
          'comparisons?': type(
            type({
              id: 'string',
              'variableId?': 'string',
              'comparisonOperator?':
                "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
              'value?': 'string',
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
})

export type ChoiceInputSchema = typeof ChoiceInputSchema.infer

export const FileInputSchema = type({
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
    'allowedFileTypes?': type({ 'isEnabled?': 'boolean', 'types?': 'string[]' }),
    'capture?': "'environment' | 'user'",
    'visibility?': "'Auto' | 'Public' | 'Private'",
  }),
})

export type FileInputSchema = typeof FileInputSchema.infer

export const PictureChoiceInputSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'picture choice input'",
  items: type(
    type({
      id: 'string',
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
              id: 'string',
              'variableId?': 'string',
              'comparisonOperator?':
                "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
              'value?': 'string',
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
})

export type PictureChoiceInputSchema = typeof PictureChoiceInputSchema.infer

export const CodeSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Code'",
  'options?': type({
    'name?': 'string',
    'content?': 'string',
    'isExecutedOnClient?': 'boolean',
    'shouldExecuteInParentContext?': 'boolean',
  }),
})

export type CodeSchema = typeof CodeSchema.infer

export const RedirectSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Redirect'",
  'options?': type({ 'url?': 'string', 'isNewTab?': 'boolean' }),
})

export type RedirectSchema = typeof RedirectSchema.infer

export const CustomSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  'expressionToEvaluate?': 'string',
  'isCode?': 'boolean',
  'expressionDescription?': 'string',
  'saveErrorInVariableId?': 'string',
  type: "'Custom'",
})

export type CustomSchema = typeof CustomSchema.infer

export const NowSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type NowSchema = typeof NowSchema.infer

export const TodaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type TodaySchema = typeof TodaySchema.infer

export const MapItemWithSameIndexSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Map item with same index'",
  'mapListItemParams?': type({
    'baseItemVariableId?': 'string',
    'baseListVariableId?': 'string',
    'targetListVariableId?': 'string',
  }),
})

export type MapItemWithSameIndexSchema = typeof MapItemWithSameIndexSchema.infer

export const AppendValuesSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Append value(s)'",
  'item?': 'string',
})

export type AppendValuesSchema = typeof AppendValuesSchema.infer

export const PopSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Pop' | 'Shift'",
  'saveItemInVariableId?': 'string',
})

export type PopSchema = typeof PopSchema.infer

export const SetVariableSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Set variable'",
  'options?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                'variableId?': 'string',
                'isExecutedOnClient?': 'boolean',
                'expressionToEvaluate?': 'string',
                'isCode?': 'boolean',
                'expressionDescription?': 'string',
                'saveErrorInVariableId?': 'string',
                'type?': 'unknown',
              }),
            ).or(CustomSchema),
          ).or(NowSchema),
        ).or(TodaySchema),
      ).or(MapItemWithSameIndexSchema),
    ).or(AppendValuesSchema),
  ).or(PopSchema),
})

export type SetVariableSchema = typeof SetVariableSchema.infer

export const TypebotLinkSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Typebot link'",
  'options?': type({ 'typebotId?': 'string', 'groupId?': 'string', 'mergeResults?': 'boolean' }),
})

export type TypebotLinkSchema = typeof TypebotLinkSchema.infer

export const WaitSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Wait'",
  'options?': type({ 'secondsToWaitFor?': 'string', 'shouldPause?': 'boolean' }),
})

export type WaitSchema = typeof WaitSchema.infer

export const JumpSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Jump'",
  'options?': type({ 'groupId?': 'string', 'blockId?': 'string' }),
})

export type JumpSchema = typeof JumpSchema.infer

export const ReturnSchema = type({ id: 'string', 'outgoingEdgeId?': 'string', type: "'Return'" })

export type ReturnSchema = typeof ReturnSchema.infer

export const ConditionSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Condition'",
  items: type(
    type({
      id: 'string',
      'outgoingEdgeId?': 'string',
      'content?': type({
        'logicalOperator?': "'OR' | 'AND'",
        'comparisons?': type(
          type({
            id: 'string',
            'variableId?': 'string',
            'comparisonOperator?':
              "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
            'value?': 'string',
          }),
        ).array(),
      }),
    }),
  ).array(),
  'options?': 'unknown',
})

export type ConditionSchema = typeof ConditionSchema.infer

export const AbTestSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'AB test'",
  items: type([
    type({ id: 'string', 'outgoingEdgeId?': 'string', path: "'a'" }),
    type({ id: 'string', 'outgoingEdgeId?': 'string', path: "'b'" }),
  ]),
  'options?': type({ 'aPercent?': 'number >= 0 & number <= 100' }),
})

export type AbTestSchema = typeof AbTestSchema.infer

export const WebhookSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'webhook'",
  'options?': type({
    'responseVariableMapping?': type(
      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
    ).array(),
  }),
})

export type WebhookSchema = typeof WebhookSchema.infer

export const ChatwootSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Chatwoot'",
  'options?': type({
    'task?': "'Show widget' | 'Close widget'",
    'baseUrl?': 'string',
    'websiteToken?': 'string',
    'user?': type({
      'id?': 'string',
      'email?': 'string',
      'name?': 'string',
      'avatarUrl?': 'string',
      'phoneNumber?': 'string',
    }),
  }),
})

export type ChatwootSchema = typeof ChatwootSchema.infer

export const GoogleAnalyticsSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Google Analytics'",
  'options?': type({
    'trackingId?': 'string',
    'category?': 'string',
    'action?': 'string',
    'label?': 'string',
    'value?': 'string | number',
    'sendTo?': 'string',
  }),
})

export type GoogleAnalyticsSchema = typeof GoogleAnalyticsSchema.infer

export const CreateChatCompletionSchema = type({
  task: "'Create chat completion'",
  'model?': 'string',
  'messages?': type(
    type(
      type(
        type({
          id: 'string',
          'role?': "'system' | 'user' | 'assistant'",
          'content?': 'string',
          'name?': 'string',
        }),
      ).or(
        type({
          id: 'string',
          role: "'Messages sequence ✨'",
          'content?': type({
            'assistantMessagesVariableId?': 'string',
            'userMessagesVariableId?': 'string',
          }),
        }),
      ),
    ).or(
      type({
        id: 'string',
        role: "'Dialogue'",
        'dialogueVariableId?': 'string',
        'startsBy?': "'user' | 'assistant'",
      }),
    ),
  ).array(),
  'advancedSettings?': type({ 'temperature?': 'string | number' }),
  'responseMapping?': type(
    type({
      id: 'string',
      valueToExtract: "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
      'variableId?': 'string',
    }),
  ).array(),
  'credentialsId?': 'string',
  'baseUrl?': 'string',
  'apiVersion?': 'string',
})

export type CreateChatCompletionSchema = typeof CreateChatCompletionSchema.infer

export const CreateImageSchema = type({
  task: "'Create image'",
  'prompt?': 'string',
  advancedOptions: type({ 'size?': "'256x256' | '512x512' | '1024x1024'" }),
  responseMapping: type(
    type({ id: 'string', valueToExtract: "'Image URL'", 'variableId?': 'string' }),
  ).array(),
  'credentialsId?': 'string',
  'baseUrl?': 'string',
  'apiVersion?': 'string',
})

export type CreateImageSchema = typeof CreateImageSchema.infer

export const CreateSpeechSchema = type({
  'credentialsId?': 'string',
  'baseUrl?': 'string',
  'apiVersion?': 'string',
  task: "'Create speech'",
  'model?': 'string',
  'input?': 'string',
  'voice?': "'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'",
  'saveUrlInVariableId?': 'string',
})

export type CreateSpeechSchema = typeof CreateSpeechSchema.infer

export const OpenaiSchema = type({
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
      ).or(CreateChatCompletionSchema),
    ).or(CreateImageSchema),
  ).or(CreateSpeechSchema),
})

export type OpenaiSchema = typeof OpenaiSchema.infer

export const EmailSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Email'",
  'options?': type({
    'credentialsId?': 'string',
    'isCustomBody?': 'boolean',
    'isBodyCode?': 'boolean',
    'recipients?': 'string[]',
    'subject?': 'string',
    'body?': 'string',
    'replyTo?': 'string',
    'cc?': 'string[]',
    'bcc?': 'string[]',
    'attachmentsVariableId?': 'string',
  }),
})

export type EmailSchema = typeof EmailSchema.infer

export const LeadSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type LeadSchema = typeof LeadSchema.infer

export const PixelSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Pixel'",
  'options?': type(
    type(
      type({
        'pixelId?': 'string',
        'isInitSkip?': 'boolean',
        'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
        'eventType?': 'unknown',
      }),
    ).or(LeadSchema),
  ).or(
    type({
      'pixelId?': 'string',
      'isInitSkip?': 'boolean',
      'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
      eventType: "'Custom'",
      'name?': 'string',
    }),
  ),
})

export type PixelSchema = typeof PixelSchema.infer

export const GetDataFromSheetSchema = type({
  'credentialsId?': 'string',
  'sheetId?': 'string',
  'spreadsheetId?': 'string',
  action: "'Get data from sheet'",
  'filter?': type({
    'comparisons?': type(
      type({
        id: 'string',
        'column?': 'string',
        'comparisonOperator?':
          "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
        'value?': 'string',
      }),
    ).array(),
    'logicalOperator?': "'OR' | 'AND'",
  }),
  'cellsToExtract?': type(
    type({ 'column?': 'string', id: 'string', 'variableId?': 'string' }),
  ).array(),
  'totalRowsToExtract?': "'All' | 'First' | 'Last' | 'Random'",
})

export type GetDataFromSheetSchema = typeof GetDataFromSheetSchema.infer

export const InsertARowSchema = type({
  'credentialsId?': 'string',
  'sheetId?': 'string',
  'spreadsheetId?': 'string',
  action: "'Insert a row'",
  'cellsToInsert?': type(type({ 'column?': 'string', 'value?': 'string', id: 'string' })).array(),
})

export type InsertARowSchema = typeof InsertARowSchema.infer

export const UpdateARowSchema = type({
  'credentialsId?': 'string',
  'sheetId?': 'string',
  'spreadsheetId?': 'string',
  action: "'Update a row'",
  'cellsToUpsert?': type(type({ 'column?': 'string', 'value?': 'string', id: 'string' })).array(),
  'filter?': type({
    'comparisons?': type(
      type({
        id: 'string',
        'column?': 'string',
        'comparisonOperator?':
          "'Equal to' | 'Not equal' | 'Contains' | 'Does not contain' | 'Greater than' | 'Greater or equal to' | 'Less than' | 'Less or equal to' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with' | 'Matches regex' | 'Does not match regex'",
        'value?': 'string',
      }),
    ).array(),
    'logicalOperator?': "'OR' | 'AND'",
  }),
})

export type UpdateARowSchema = typeof UpdateARowSchema.infer

export const GoogleSheetsSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Google Sheets'",
  'options?': type(type(type(GetDataFromSheetSchema).or(InsertARowSchema)).or(UpdateARowSchema)).or(
    type({
      'credentialsId?': 'string',
      'sheetId?': 'string',
      'spreadsheetId?': 'string',
      'action?': 'unknown',
    }),
  ),
})

export type GoogleSheetsSchema = typeof GoogleSheetsSchema.infer

export const MakeComSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Make.com'",
  'options?': type({
    'variablesForTest?': type(
      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
    ).array(),
    'responseVariableMapping?': type(
      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
    ).array(),
    'isCustomBody?': 'boolean',
    'isExecutedOnClient?': 'boolean',
    'webhook?': type({
      'queryParams?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'headers?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'method?':
        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
      'url?': 'string',
      'body?': 'string',
    }),
    'timeout?': 'number >= 1 & number <= 120',
    'proxyCredentialsId?': 'string',
  }),
})

export type MakeComSchema = typeof MakeComSchema.infer

export const PabblySchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Pabbly'",
  'options?': type({
    'variablesForTest?': type(
      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
    ).array(),
    'responseVariableMapping?': type(
      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
    ).array(),
    'isCustomBody?': 'boolean',
    'isExecutedOnClient?': 'boolean',
    'webhook?': type({
      'queryParams?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'headers?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'method?':
        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
      'url?': 'string',
      'body?': 'string',
    }),
    'timeout?': 'number >= 1 & number <= 120',
    'proxyCredentialsId?': 'string',
  }),
})

export type PabblySchema = typeof PabblySchema.infer

export const ZapierSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Zapier'",
  'options?': type({
    'variablesForTest?': type(
      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
    ).array(),
    'responseVariableMapping?': type(
      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
    ).array(),
    'isCustomBody?': 'boolean',
    'isExecutedOnClient?': 'boolean',
    'webhook?': type({
      'queryParams?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'headers?': type(type({ id: 'string', 'key?': 'string', 'value?': 'string' })).array(),
      'method?':
        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
      'url?': 'string',
      'body?': 'string',
    }),
    'timeout?': 'number >= 1 & number <= 120',
    'proxyCredentialsId?': 'string',
  }),
})

export type ZapierSchema = typeof ZapierSchema.infer

export const AskAssistantSchema = type({
  'baseUrl?': 'string',
  'apiVersion?': 'string',
  'credentialsId?': 'string',
  action: "'Ask Assistant'",
  'assistantId?': 'string',
  'threadVariableId?': 'string',
  'message?': 'string',
  'functions?': type(type({ 'name?': 'string', 'code?': 'string' })).array(),
  'additionalInstructions?': 'string',
  'responseMapping?': type(
    type({ 'item?': "'Message' | 'Thread ID'", 'variableId?': 'string' }),
  ).array(),
  'threadId?': 'string',
})

export type AskAssistantSchema = typeof AskAssistantSchema.infer

export const AskModelSchema = type({
  'baseUrl?': 'string',
  'apiVersion?': 'string',
  'credentialsId?': 'string',
  action: "'Ask Model'",
  'model?': 'string',
  'message?': 'string',
  'instructions?': 'string',
  'responseIdVariableId?': 'string',
  'fileSearchVectorStoreIds?': 'string[]',
  'fileSearchMaxNumResults?': 'string | number',
  'fileSearchScoreThreshold?': 'string | number',
  'webSearchEnabled?': 'boolean',
  'codeInterpreterEnabled?': 'boolean',
  'functions?': type(
    type({
      'name?': 'string',
      'description?': 'string',
      'parameters?': type(
        type(
          type(
            type(
              type(type({ 'type?': 'unknown' })).or(
                type({
                  type: "'string'",
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).or(
              type({
                type: "'number'",
                'name?': 'string',
                'description?': 'string',
                'required?': 'boolean',
              }),
            ),
          ).or(
            type({
              type: "'boolean'",
              'name?': 'string',
              'description?': 'string',
              'required?': 'boolean',
            }),
          ),
        ).or(
          type({
            type: "'enum'",
            'values?': 'string[]',
            'name?': 'string',
            'description?': 'string',
            'required?': 'boolean',
          }),
        ),
      ).array(),
      'code?': 'string',
    }),
  ).array(),
  'temperature?': 'string | number',
  'responseMapping?': type(
    type({ 'item?': "'Message' | 'Response ID'", 'variableId?': 'string' }),
  ).array(),
})

export type AskModelSchema = typeof AskModelSchema.infer

export const GenerateVariablesSchema = type({
  'baseUrl?': 'string',
  'apiVersion?': 'string',
  'credentialsId?': 'string',
  action: "'Generate variables'",
  'model?': 'string',
  'prompt?': 'string',
  'variablesToExtract?': type(
    type(
      type(
        type(
          type(
            type(type({ 'type?': 'unknown' })).or(
              type({
                type: "'string'",
                'variableId?': 'string',
                'description?': 'string',
                'isRequired?': 'boolean',
              }),
            ),
          ).or(
            type({
              type: "'number'",
              'variableId?': 'string',
              'description?': 'string',
              'isRequired?': 'boolean',
            }),
          ),
        ).or(
          type({
            type: "'boolean'",
            'variableId?': 'string',
            'description?': 'string',
            'isRequired?': 'boolean',
          }),
        ),
      ).or(
        type({
          type: "'array'",
          'variableId?': 'string',
          'description?': 'string',
          'isRequired?': 'boolean',
        }),
      ),
    ).or(
      type({
        type: "'enum'",
        'values?': 'string[]',
        'variableId?': 'string',
        'description?': 'string',
        'isRequired?': 'boolean',
      }),
    ),
  ).array(),
})

export type GenerateVariablesSchema = typeof GenerateVariablesSchema.infer

export const CreateTranscriptionSchema = type({
  'baseUrl?': 'string',
  'apiVersion?': 'string',
  'credentialsId?': 'string',
  action: "'Create transcription'",
  'url?': 'string',
  'model?': 'string',
  'prompt?': 'string',
  'transcriptionVariableId?': 'string',
})

export type CreateTranscriptionSchema = typeof CreateTranscriptionSchema.infer

export const BookEventSchema = type({
  'baseUrl?': 'string',
  'credentialsId?': 'string',
  action: "'Book event'",
  'link?': 'string',
  'layout?': "'Month' | 'Weekly' | 'Columns'",
  'name?': 'string',
  'email?': 'string',
  'additionalNotes?': 'string',
  'phone?': 'string',
  'anyPrefilledInformations?': type(type({ 'questionId?': 'string', 'value?': 'string' })).array(),
  'saveBookedDateInVariableId?': 'string',
})

export type BookEventSchema = typeof BookEventSchema.infer

export const CalComSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'cal-com'",
  'options?': type(
    type({ 'baseUrl?': 'string', 'credentialsId?': 'string', 'action?': 'unknown' }),
  ).or(BookEventSchema),
})

export type CalComSchema = typeof CalComSchema.infer

export const SendMessageSchema = type({
  'credentialsId?': 'string',
  action: "'Send Message'",
  'botId?': 'string',
  'threadId?': 'string',
  'message?': 'string',
  'responseMapping?': type(
    type({ 'item?': "'Message' | 'Thread ID'", 'variableId?': 'string' }),
  ).array(),
})

export type SendMessageSchema = typeof SendMessageSchema.infer

export const ChatNodeSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'chat-node'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    SendMessageSchema,
  ),
})

export type ChatNodeSchema = typeof ChatNodeSchema.infer

export const GenerateAQrCodeSchema = type({
  'credentialsId?': 'string',
  action: "'Generate a QR Code'",
  'data?': 'string',
  'saveUrlInVariableId?': 'string',
})

export type GenerateAQrCodeSchema = typeof GenerateAQrCodeSchema.infer

export const QrCodeSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'qr-code'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    GenerateAQrCodeSchema,
  ),
})

export type QrCodeSchema = typeof QrCodeSchema.infer

export const CreateChatMessageSchema = type({
  'credentialsId?': 'string',
  action: "'Create Chat Message'",
  'query?': 'string',
  'conversationVariableId?': 'string',
  'user?': 'string',
  'inputs?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
  'responseMapping?': type(
    type({
      'item?':
        "'Answer' | 'Total Tokens' | 'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
      'variableId?': 'string',
    }),
  ).array(),
})

export type CreateChatMessageSchema = typeof CreateChatMessageSchema.infer

export const QueryKnowledgeBaseSchema = type({
  'credentialsId?': 'string',
  action: "'Query Knowledge Base'",
  'datasetId?': 'string',
  'query?': 'string',
  'responseMapping?': type(
    type({ 'item?': "'Retrieved chunks'", 'variableId?': 'string' }),
  ).array(),
})

export type QueryKnowledgeBaseSchema = typeof QueryKnowledgeBaseSchema.infer

export const DifyAiSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'dify-ai'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(CreateChatMessageSchema),
  ).or(QueryKnowledgeBaseSchema),
})

export type DifyAiSchema = typeof DifyAiSchema.infer

export const MistralSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'mistral'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
      type({
        'credentialsId?': 'string',
        action: "'Create chat completion'",
        'model?': 'string',
        'messages?': type(
          type(
            type(
              type(
                type(type({ 'role?': 'unknown' })).or(
                  type({ role: "'system'", 'content?': 'string' }),
                ),
              ).or(type({ role: "'user'", 'content?': 'string' })),
            ).or(type({ role: "'assistant'", 'content?': 'string' })),
          ).or(
            type({
              role: "'Dialogue'",
              'dialogueVariableId?': 'string',
              'startsBy?': "'user' | 'assistant'",
            }),
          ),
        ).array(),
        'tools?': type(
          type(type({ 'type?': 'unknown' })).or(
            type({
              type: "'function'",
              'name?': 'string',
              'description?': 'string',
              'parameters?': type(
                type(
                  type(
                    type(
                      type(type({ 'type?': 'unknown' })).or(
                        type({
                          type: "'string'",
                          'name?': 'string',
                          'description?': 'string',
                          'required?': 'boolean',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'number'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'boolean'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'enum'",
                    'values?': 'string[]',
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).array(),
              'code?': 'string',
            }),
          ),
        ).array(),
        'temperature?': 'string | number',
        'responseMapping?': type(
          type({
            'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
            'variableId?': 'string',
          }),
        ).array(),
      }),
    ),
  ).or(
    type({
      'credentialsId?': 'string',
      action: "'Generate variables'",
      'model?': 'string',
      'prompt?': 'string',
      'variablesToExtract?': type(
        type(
          type(
            type(
              type(
                type(type({ 'type?': 'unknown' })).or(
                  type({
                    type: "'string'",
                    'variableId?': 'string',
                    'description?': 'string',
                    'isRequired?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'number'",
                  'variableId?': 'string',
                  'description?': 'string',
                  'isRequired?': 'boolean',
                }),
              ),
            ).or(
              type({
                type: "'boolean'",
                'variableId?': 'string',
                'description?': 'string',
                'isRequired?': 'boolean',
              }),
            ),
          ).or(
            type({
              type: "'array'",
              'variableId?': 'string',
              'description?': 'string',
              'isRequired?': 'boolean',
            }),
          ),
        ).or(
          type({
            type: "'enum'",
            'values?': 'string[]',
            'variableId?': 'string',
            'description?': 'string',
            'isRequired?': 'boolean',
          }),
        ),
      ).array(),
    }),
  ),
})

export type MistralSchema = typeof MistralSchema.infer

export const ConvertTextToSpeechSchema = type({
  'credentialsId?': 'string',
  action: "'Convert text to speech'",
  'text?': 'string',
  'voiceId?': 'string',
  'modelId?': 'string',
  'saveUrlInVariableId?': 'string',
})

export type ConvertTextToSpeechSchema = typeof ConvertTextToSpeechSchema.infer

export const ElevenlabsSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'elevenlabs'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    ConvertTextToSpeechSchema,
  ),
})

export type ElevenlabsSchema = typeof ElevenlabsSchema.infer

export const AnthropicSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'anthropic'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
      type({
        'credentialsId?': 'string',
        action: "'Create Chat Message'",
        'model?': 'string',
        'messages?': type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(type({ role: "'user'", 'content?': 'string' })),
            ).or(type({ role: "'assistant'", 'content?': 'string' })),
          ).or(
            type({
              role: "'Dialogue'",
              'dialogueVariableId?': 'string',
              'startsBy?': "'user' | 'assistant'",
            }),
          ),
        ).array(),
        'tools?': type(
          type(type({ 'type?': 'unknown' })).or(
            type({
              type: "'function'",
              'name?': 'string',
              'description?': 'string',
              'parameters?': type(
                type(
                  type(
                    type(
                      type(type({ 'type?': 'unknown' })).or(
                        type({
                          type: "'string'",
                          'name?': 'string',
                          'description?': 'string',
                          'required?': 'boolean',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'number'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'boolean'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'enum'",
                    'values?': 'string[]',
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).array(),
              'code?': 'string',
            }),
          ),
        ).array(),
        'systemMessage?': 'string',
        'temperature?': 'string | number',
        'maxTokens?': 'string | number',
        'responseMapping?': type(
          type({ 'item?': "'Message content'", 'variableId?': 'string' }),
        ).array(),
      }),
    ),
  ).or(
    type({
      'credentialsId?': 'string',
      action: "'Generate variables'",
      'model?': 'string',
      'prompt?': 'string',
      'variablesToExtract?': type(
        type(
          type(
            type(
              type(
                type(type({ 'type?': 'unknown' })).or(
                  type({
                    type: "'string'",
                    'variableId?': 'string',
                    'description?': 'string',
                    'isRequired?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'number'",
                  'variableId?': 'string',
                  'description?': 'string',
                  'isRequired?': 'boolean',
                }),
              ),
            ).or(
              type({
                type: "'boolean'",
                'variableId?': 'string',
                'description?': 'string',
                'isRequired?': 'boolean',
              }),
            ),
          ).or(
            type({
              type: "'array'",
              'variableId?': 'string',
              'description?': 'string',
              'isRequired?': 'boolean',
            }),
          ),
        ).or(
          type({
            type: "'enum'",
            'values?': 'string[]',
            'variableId?': 'string',
            'description?': 'string',
            'isRequired?': 'boolean',
          }),
        ),
      ).array(),
    }),
  ),
})

export type AnthropicSchema = typeof AnthropicSchema.infer

export const TogetherAiSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'together-ai'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    type({
      'credentialsId?': 'string',
      action: "'Create chat completion'",
      'model?': 'string',
      'messages?': type(
        type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(
                type({ role: "'system'", 'content?': 'string' }),
              ),
            ).or(type({ role: "'user'", 'content?': 'string' })),
          ).or(type({ role: "'assistant'", 'content?': 'string' })),
        ).or(
          type({
            role: "'Dialogue'",
            'dialogueVariableId?': 'string',
            'startsBy?': "'user' | 'assistant'",
          }),
        ),
      ).array(),
      'tools?': type(
        type(type({ 'type?': 'unknown' })).or(
          type({
            type: "'function'",
            'name?': 'string',
            'description?': 'string',
            'parameters?': type(
              type(
                type(
                  type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({
                        type: "'string'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'number'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'boolean'",
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'enum'",
                  'values?': 'string[]',
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).array(),
            'code?': 'string',
          }),
        ),
      ).array(),
      'temperature?': 'string | number',
      'responseMapping?': type(
        type({
          'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
          'variableId?': 'string',
        }),
      ).array(),
    }),
  ),
})

export type TogetherAiSchema = typeof TogetherAiSchema.infer

export const OpenRouterSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'open-router'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    type({
      'credentialsId?': 'string',
      action: "'Create chat completion'",
      'model?': 'string',
      'messages?': type(
        type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(
                type({ role: "'system'", 'content?': 'string' }),
              ),
            ).or(type({ role: "'user'", 'content?': 'string' })),
          ).or(type({ role: "'assistant'", 'content?': 'string' })),
        ).or(
          type({
            role: "'Dialogue'",
            'dialogueVariableId?': 'string',
            'startsBy?': "'user' | 'assistant'",
          }),
        ),
      ).array(),
      'tools?': type(
        type(type({ 'type?': 'unknown' })).or(
          type({
            type: "'function'",
            'name?': 'string',
            'description?': 'string',
            'parameters?': type(
              type(
                type(
                  type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({
                        type: "'string'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'number'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'boolean'",
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'enum'",
                  'values?': 'string[]',
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).array(),
            'code?': 'string',
          }),
        ),
      ).array(),
      'temperature?': 'string | number',
      'responseMapping?': type(
        type({
          'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
          'variableId?': 'string',
        }),
      ).array(),
    }),
  ),
})

export type OpenRouterSchema = typeof OpenRouterSchema.infer

export const SearchRecordsSchema = type({
  'credentialsId?': 'string',
  action: "'Search Records'",
  'tableId?': 'string',
  'viewId?': 'string',
  'returnType?': "'All' | 'First' | 'Last' | 'Random'",
  'filter?': type({
    comparisons: type(
      type({
        'input?': 'string',
        'operator?':
          "'Equal to' | 'Not equal' | 'Contains' | 'Greater than' | 'Less than' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with'",
        'value?': 'string',
      }),
    ).array(),
    'joiner?': "'AND' | 'OR'",
  }),
  'responseMapping?': type(type({ 'fieldName?': 'string', 'variableId?': 'string' })).array(),
})

export type SearchRecordsSchema = typeof SearchRecordsSchema.infer

export const CreateRecordSchema = type({
  'credentialsId?': 'string',
  action: "'Create Record'",
  'tableId?': 'string',
  'fields?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type CreateRecordSchema = typeof CreateRecordSchema.infer

export const UpdateExistingRecordSchema = type({
  'credentialsId?': 'string',
  action: "'Update Existing Record'",
  'tableId?': 'string',
  'viewId?': 'string',
  'filter?': type({
    comparisons: type(
      type({
        'input?': 'string',
        'operator?':
          "'Equal to' | 'Not equal' | 'Contains' | 'Greater than' | 'Less than' | 'Is set' | 'Is empty' | 'Starts with' | 'Ends with'",
        'value?': 'string',
      }),
    ).array(),
    'joiner?': "'AND' | 'OR'",
  }),
  'updates?': type(type({ 'fieldName?': 'string', 'value?': 'string' })).array(),
})

export type UpdateExistingRecordSchema = typeof UpdateExistingRecordSchema.infer

export const NocodbSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'nocodb'",
  'options?': type(
    type(
      type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(SearchRecordsSchema),
    ).or(CreateRecordSchema),
  ).or(UpdateExistingRecordSchema),
})

export type NocodbSchema = typeof NocodbSchema.infer

export const AliasSchema = type({
  'credentialsId?': 'string',
  action: "'Alias'",
  'userId?': 'string',
  'previousId?': 'string',
})

export type AliasSchema = typeof AliasSchema.infer

export const IdentifyUserSchema = type({
  'credentialsId?': 'string',
  action: "'Identify User'",
  'userId?': 'string',
  'email?': 'string',
  'traits?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type IdentifyUserSchema = typeof IdentifyUserSchema.infer

export const PageSchema = type({
  'credentialsId?': 'string',
  action: "'Page'",
  'userId?': 'string',
  'name?': 'string',
  'category?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type PageSchema = typeof PageSchema.infer

export const TrackSchema = type({
  'credentialsId?': 'string',
  action: "'Track'",
  'eventName?': 'string',
  'userId?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type TrackSchema = typeof TrackSchema.infer

export const SegmentSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'segment'",
  'options?': type(
    type(
      type(type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(AliasSchema)).or(
        IdentifyUserSchema,
      ),
    ).or(PageSchema),
  ).or(TrackSchema),
})

export type SegmentSchema = typeof SegmentSchema.infer

export const GroqSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'groq'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    type({
      'credentialsId?': 'string',
      action: "'Create chat completion'",
      'model?': 'string',
      'messages?': type(
        type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(
                type({ role: "'system'", 'content?': 'string' }),
              ),
            ).or(type({ role: "'user'", 'content?': 'string' })),
          ).or(type({ role: "'assistant'", 'content?': 'string' })),
        ).or(
          type({
            role: "'Dialogue'",
            'dialogueVariableId?': 'string',
            'startsBy?': "'user' | 'assistant'",
          }),
        ),
      ).array(),
      'tools?': type(
        type(type({ 'type?': 'unknown' })).or(
          type({
            type: "'function'",
            'name?': 'string',
            'description?': 'string',
            'parameters?': type(
              type(
                type(
                  type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({
                        type: "'string'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'number'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'boolean'",
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'enum'",
                  'values?': 'string[]',
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).array(),
            'code?': 'string',
          }),
        ),
      ).array(),
      'temperature?': 'string | number',
      'responseMapping?': type(
        type({
          'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
          'variableId?': 'string',
        }),
      ).array(),
    }),
  ),
})

export type GroqSchema = typeof GroqSchema.infer

export const OpenWebWidgetSchema = type({
  'credentialsId?': 'string',
  action: "'Open Web Widget'",
  'userId?': 'string',
  'name?': 'string',
  'email?': 'string',
  'webWidgetKey?': 'string',
})

export type OpenWebWidgetSchema = typeof OpenWebWidgetSchema.infer

export const ZendeskSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'zendesk'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    OpenWebWidgetSchema,
  ),
})

export type ZendeskSchema = typeof ZendeskSchema.infer

export const CaptureSchema = type({
  'credentialsId?': 'string',
  action: "'Capture'",
  'isAnonymous?': 'boolean',
  'distinctId?': 'string',
  'event?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
  'personProperties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
  'groups?': type(type({ 'type?': 'string', 'key?': 'string' })).array(),
})

export type CaptureSchema = typeof CaptureSchema.infer

export const IdentifyGroupSchema = type({
  'credentialsId?': 'string',
  action: "'Identify Group'",
  'distinctId?': 'string',
  'groupType?': 'string',
  'groupKey?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type IdentifyGroupSchema = typeof IdentifyGroupSchema.infer

export const PosthogSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'posthog'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(CaptureSchema),
  ).or(IdentifyGroupSchema),
})

export type PosthogSchema = typeof PosthogSchema.infer

export const PerplexitySchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'perplexity'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    type({
      'credentialsId?': 'string',
      action: "'Create chat completion'",
      'model?': 'string',
      'messages?': type(
        type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(
                type({ role: "'system'", 'content?': 'string' }),
              ),
            ).or(type({ role: "'user'", 'content?': 'string' })),
          ).or(type({ role: "'assistant'", 'content?': 'string' })),
        ).or(
          type({
            role: "'Dialogue'",
            'dialogueVariableId?': 'string',
            'startsBy?': "'user' | 'assistant'",
          }),
        ),
      ).array(),
      'tools?': type(
        type(type({ 'type?': 'unknown' })).or(
          type({
            type: "'function'",
            'name?': 'string',
            'description?': 'string',
            'parameters?': type(
              type(
                type(
                  type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({
                        type: "'string'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'number'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'boolean'",
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'enum'",
                  'values?': 'string[]',
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).array(),
            'code?': 'string',
          }),
        ),
      ).array(),
      'temperature?': 'string | number',
      'responseMapping?': type(
        type({
          'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
          'variableId?': 'string',
        }),
      ).array(),
    }),
  ),
})

export type PerplexitySchema = typeof PerplexitySchema.infer

export const DeepseekSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'deepseek'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    type({
      'credentialsId?': 'string',
      action: "'Create chat completion'",
      'model?': 'string',
      'messages?': type(
        type(
          type(
            type(
              type(type({ 'role?': 'unknown' })).or(
                type({ role: "'system'", 'content?': 'string' }),
              ),
            ).or(type({ role: "'user'", 'content?': 'string' })),
          ).or(type({ role: "'assistant'", 'content?': 'string' })),
        ).or(
          type({
            role: "'Dialogue'",
            'dialogueVariableId?': 'string',
            'startsBy?': "'user' | 'assistant'",
          }),
        ),
      ).array(),
      'tools?': type(
        type(type({ 'type?': 'unknown' })).or(
          type({
            type: "'function'",
            'name?': 'string',
            'description?': 'string',
            'parameters?': type(
              type(
                type(
                  type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({
                        type: "'string'",
                        'name?': 'string',
                        'description?': 'string',
                        'required?': 'boolean',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'number'",
                      'name?': 'string',
                      'description?': 'string',
                      'required?': 'boolean',
                    }),
                  ),
                ).or(
                  type({
                    type: "'boolean'",
                    'name?': 'string',
                    'description?': 'string',
                    'required?': 'boolean',
                  }),
                ),
              ).or(
                type({
                  type: "'enum'",
                  'values?': 'string[]',
                  'name?': 'string',
                  'description?': 'string',
                  'required?': 'boolean',
                }),
              ),
            ).array(),
            'code?': 'string',
          }),
        ),
      ).array(),
      'temperature?': 'string | number',
      'responseMapping?': type(
        type({
          'item?': "'Message content' | 'Total tokens' | 'Prompt tokens' | 'Completion tokens'",
          'variableId?': 'string',
        }),
      ).array(),
    }),
  ),
})

export type DeepseekSchema = typeof DeepseekSchema.infer

export const EmployeeIdSchema = type({ type: "'Employee ID'", 'employeeId?': 'string' })

export type EmployeeIdSchema = typeof EmployeeIdSchema.infer

export const GetUsersSchema = type({
  'credentialsId?': 'string',
  action: "'Get Users'",
  'filter?': type(
    type(type({ 'type?': 'unknown' })).or(type({ type: "'User ID'", 'userId?': 'string' })),
  ).or(EmployeeIdSchema),
  'responseMapping?': type(
    type({
      'item?':
        "'Emails' | 'Company Names' | 'First Names' | 'Second Names' | 'Display Names' | 'Initials' | 'Job Titles' | 'Profile Photo IDs' | 'Timezones' | 'Manager IDs' | 'Department Names' | 'Account Statuses' | 'User IDs' | 'Employee IDs'",
      'variableId?': 'string',
    }),
  ).array(),
})

export type GetUsersSchema = typeof GetUsersSchema.infer

export const SendFeedEventSchema = type({
  'credentialsId?': 'string',
  action: "'Send Feed Event'",
  'categoryId?': 'string',
  'ribbonColor?': 'string',
  'sections?': type(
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
                        type(type({ 'type?': 'unknown' })).or(
                          type({ type: "'Header'", 'title?': 'string', 'iconUrl?': 'string' }),
                        ),
                      ).or(type({ type: "'Text'", 'value?': 'string' })),
                    ).or(
                      type({
                        type: "'Labelled Text'",
                        'label?': 'string',
                        'value?': 'string',
                        'iconUrl?': 'string',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'Image'",
                      'imageUrl?': 'string',
                      'fitImage?': 'boolean',
                      'width?': 'string | number',
                      'height?': 'string | number',
                    }),
                  ),
                ).or(type({ type: "'Image gallery'", 'imageUrls?': 'string[]' })),
              ).or(type({ type: "'YouTube'", 'link?': 'string' })),
            ).or(
              type({
                type: "'Link'",
                'url?': 'string',
                'title?': 'string',
                'description?': 'string',
                'imageUrl?': 'string',
                'imagePlacement?': "'left' | 'right' | 'top'",
              }),
            ),
          ).or(
            type({
              type: "'Buttons'",
              'buttons?': type(
                type({
                  clientAction: type(
                    type(type({ 'type?': 'unknown' })).or(
                      type({ type: "'Open Link'", 'url?': 'string' }),
                    ),
                  ).or(type({ type: "'Open Webview'", 'url?': 'string' })),
                  'label?': 'string',
                  'iconUrl?': 'string',
                }),
              ).array(),
            }),
          ),
        ).or(type({ type: "'Attachment'", 'url?': 'string' })),
      ).or(
        type({
          type: "'Event'",
          'title?': 'string',
          'description?': 'string',
          'start?': 'string',
          'end?': 'string',
          'allDay?': 'boolean',
        }),
      ),
    ).or(
      type({
        type: "'Horizontal Bar Chart'",
        'total?': 'string | number',
        'data?': type(
          type({ 'name?': 'string', 'value?': 'string | number', 'label?': 'string' }),
        ).array(),
      }),
    ),
  ).array(),
  'allowComments?': 'boolean',
  'allowReactions?': 'boolean',
  'userIds?': 'string[]',
  'groupIds?': 'string[]',
  'pushNotification?': type({ 'title?': 'string', 'text?': 'string' }),
  'responseMapping?': type(type({ 'item?': "'Event ID'", 'variableId?': 'string' })).array(),
})

export type SendFeedEventSchema = typeof SendFeedEventSchema.infer

export const SendChatMessageSchema = type({
  'credentialsId?': 'string',
  action: "'Send Chat Message'",
  'userIds?': 'string',
  'message?': 'string',
  'unfurlLinks?': 'boolean',
  'responseMapping?': type(
    type({ 'item?': "'Sent count' | 'Failed user IDs'", 'variableId?': 'string' }),
  ).array(),
})

export type SendChatMessageSchema = typeof SendChatMessageSchema.infer

export const BlinkSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'blink'",
  'options?': type(
    type(
      type(type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(GetUsersSchema)).or(
        SendFeedEventSchema,
      ),
    ).or(SendChatMessageSchema),
  ).or(type({ 'credentialsId?': 'string', action: "'Redirect'", 'url?': 'string' })),
})

export type BlinkSchema = typeof BlinkSchema.infer

export const SendEmailSchema = type({
  'credentialsId?': 'string',
  action: "'Send email'",
  'to?': 'string',
  'subject?': 'string',
  'body?': 'string',
  'attachments?': 'string',
  'label?': 'string',
  'from?': 'string',
  'threadId?': 'string',
  'replyTo?': 'string',
  'responseMapping?': type(type({ 'item?': "'Thread ID'", 'variableId?': 'string' })).array(),
})

export type SendEmailSchema = typeof SendEmailSchema.infer

export const GmailSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'gmail'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(SendEmailSchema),
})

export type GmailSchema = typeof GmailSchema.infer

export const GoogleSchema = type({ type: "'Google'", 'family?': 'string' })

export type GoogleSchema = typeof GoogleSchema.infer

export const V6Schema = type({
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
                    type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                            TypebotLinkSchema,
                          ),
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
                          type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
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
                                                              action: "'Create chat completion'",
                                                              'model?': 'string',
                                                              'messages?': type(
                                                                'unknown | unknown | unknown | unknown | unknown',
                                                              ).array(),
                                                              'tools?':
                                                                type('unknown | unknown').array(),
                                                              'temperature?': 'string | number',
                                                              'responseMapping?': type(
                                                                type({
                                                                  'item?': 'unknown',
                                                                  'variableId?': 'unknown',
                                                                }),
                                                              ).array(),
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
  edges: type(
    type({
      id: 'string',
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  selectedThemeTemplateId: 'string | null',
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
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
})

export type V6Schema = typeof V6Schema.infer

export const V61Schema = type({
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
                    type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                            TypebotLinkSchema,
                          ),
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
                          type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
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
                                                              action: "'Create chat completion'",
                                                              'model?': 'string',
                                                              'messages?': type(
                                                                'unknown | unknown | unknown | unknown | unknown',
                                                              ).array(),
                                                              'tools?':
                                                                type('unknown | unknown').array(),
                                                              'temperature?': 'string | number',
                                                              'responseMapping?': type(
                                                                type({
                                                                  'item?': 'unknown',
                                                                  'variableId?': 'unknown',
                                                                }),
                                                              ).array(),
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
  edges: type(
    type({
      id: 'string',
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  selectedThemeTemplateId: 'string | null',
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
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
})

export type V61Schema = typeof V61Schema.infer

export const YesterdaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type YesterdaySchema = typeof YesterdaySchema.infer

export const TomorrowSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type TomorrowSchema = typeof TomorrowSchema.infer

export const MomentOfTheDaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type MomentOfTheDaySchema = typeof MomentOfTheDaySchema.infer

export const EmptySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type EmptySchema = typeof EmptySchema.infer

export const EnvironmentNameSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type EnvironmentNameSchema = typeof EnvironmentNameSchema.infer

export const UserIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type UserIdSchema = typeof UserIdSchema.infer

export const ResultIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ResultIdSchema = typeof ResultIdSchema.infer

export const RandomIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type RandomIdSchema = typeof RandomIdSchema.infer

export const PhoneNumberSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const ContactNameSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ContactNameSchema = typeof ContactNameSchema.infer

export const TranscriptSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type TranscriptSchema = typeof TranscriptSchema.infer

export const ReferralClickIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ReferralClickIdSchema = typeof ReferralClickIdSchema.infer

export const ReferralSourceIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ReferralSourceIdSchema = typeof ReferralSourceIdSchema.infer

export const DeviceTypeSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type DeviceTypeSchema = typeof DeviceTypeSchema.infer

export const ShiftSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Pop' | 'Shift'",
  'saveItemInVariableId?': 'string',
})

export type ShiftSchema = typeof ShiftSchema.infer

export const ContactSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type ContactSchema = typeof ContactSchema.infer

export const CompleteregistrationSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type CompleteregistrationSchema = typeof CompleteregistrationSchema.infer

export const ScheduleSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type ScheduleSchema = typeof ScheduleSchema.infer

export const SubmitapplicationSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type SubmitapplicationSchema = typeof SubmitapplicationSchema.infer

export const ViewcontentSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type ViewcontentSchema = typeof ViewcontentSchema.infer

export const AddpaymentinfoSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type AddpaymentinfoSchema = typeof AddpaymentinfoSchema.infer

export const AddtocartSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type AddtocartSchema = typeof AddtocartSchema.infer

export const AddtowishlistSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type AddtowishlistSchema = typeof AddtowishlistSchema.infer

export const CustomizeproductSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type CustomizeproductSchema = typeof CustomizeproductSchema.infer

export const DonateSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type DonateSchema = typeof DonateSchema.infer

export const FindlocationSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type FindlocationSchema = typeof FindlocationSchema.infer

export const InitiatecheckoutSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type InitiatecheckoutSchema = typeof InitiatecheckoutSchema.infer

export const PurchaseSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type PurchaseSchema = typeof PurchaseSchema.infer

export const SearchSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type SearchSchema = typeof SearchSchema.infer

export const StarttrialSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type StarttrialSchema = typeof StarttrialSchema.infer

export const SubscribeSchema = type({
  'pixelId?': 'string',
  'isInitSkip?': 'boolean',
  'params?': type(type({ id: 'string', 'key?': 'string', 'value?': 'unknown' })).array(),
  eventType: type.enumerated(
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ),
})

export type SubscribeSchema = typeof SubscribeSchema.infer

export const V3Schema = type({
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
                  type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          id: 'string',
                          'blockId?': 'string',
                          'outgoingEdgeId?': 'string',
                          'content?': 'string',
                          'value?': 'string',
                          'displayCondition?': type({
                            'isEnabled?': 'boolean',
                            'condition?': type({
                              'logicalOperator?': 'unknown',
                              'comparisons?': 'unknown',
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
                        'placeholder?': 'string',
                        'button?': 'string',
                        'clear?': 'string',
                        'skip?': 'string',
                        'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                      }),
                      'allowedFileTypes?': type({ 'isEnabled?': 'boolean', 'types?': 'string[]' }),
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
                          'logicalOperator?': 'unknown',
                          'comparisons?': 'unknown',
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
          ).or(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                        TypebotLinkSchema,
                      ),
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
                      id: 'string',
                      'blockId?': 'string',
                      'outgoingEdgeId?': 'string',
                      'content?': type({
                        'logicalOperator?': "'OR' | 'AND'",
                        'comparisons?': 'unknown[]',
                      }),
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
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'a'",
                  }),
                  type({
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'b'",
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
                        type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                              'credentialsId?': 'string',
                              'sheetId?': 'string',
                              'spreadsheetId?': 'string',
                              action: "'Get data from sheet'",
                              'referenceCell?': type({
                                'column?': 'string',
                                'value?': 'string',
                                id: 'string',
                              }),
                              'filter?': type({
                                'comparisons?': 'unknown[]',
                                'logicalOperator?': "'OR' | 'AND'",
                              }),
                              'cellsToExtract?': type(
                                type({
                                  'column?': 'unknown',
                                  'id?': 'unknown',
                                  'variableId?': 'unknown',
                                }),
                              ).array(),
                              'totalRowsToExtract?': "'All' | 'First' | 'Last' | 'Random'",
                            }),
                          ).or(InsertARowSchema),
                        ).or(
                          type({
                            'credentialsId?': 'string',
                            'sheetId?': 'string',
                            'spreadsheetId?': 'string',
                            action: "'Update a row'",
                            'cellsToUpsert?': type(
                              type({ 'column?': 'unknown', 'value?': 'unknown', 'id?': 'unknown' }),
                            ).array(),
                            'referenceCell?': type({
                              'column?': 'string',
                              'value?': 'string',
                              id: 'string',
                            }),
                            'filter?': type({
                              'comparisons?': 'unknown[]',
                              'logicalOperator?': "'OR' | 'AND'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'credentialsId?': 'string',
                          'sheetId?': 'string',
                          'spreadsheetId?': 'string',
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
                      'variablesForTest?': type(
                        type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                      ).array(),
                      'responseVariableMapping?': type(
                        type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                      ).array(),
                      'isCustomBody?': 'boolean',
                      'isExecutedOnClient?': 'boolean',
                      'webhook?': type({
                        id: 'string',
                        'queryParams?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'headers?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'method?':
                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                        'url?': 'string',
                        'body?': 'string',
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
                    'variablesForTest?': type(
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      id: 'string',
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'method?':
                        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                      'url?': 'string',
                      'body?': 'string',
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
                  'variablesForTest?': type(
                    type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                  ).array(),
                  'responseVariableMapping?': type(
                    type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                  ).array(),
                  'isCustomBody?': 'boolean',
                  'isExecutedOnClient?': 'boolean',
                  'webhook?': type({
                    id: 'string',
                    'queryParams?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'headers?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'method?':
                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                    'url?': 'string',
                    'body?': 'string',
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
                'variablesForTest?': type(
                  type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                ).array(),
                'responseVariableMapping?': type(
                  type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                ).array(),
                'isCustomBody?': 'boolean',
                'isExecutedOnClient?': 'boolean',
                'webhook?': type({
                  id: 'string',
                  'queryParams?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'headers?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'method?':
                    "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                  'url?': 'string',
                  'body?': 'string',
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
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  selectedThemeTemplateId: 'string | null',
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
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
})

export type V3Schema = typeof V3Schema.infer

export const V4Schema = type({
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
                  type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          id: 'string',
                          'blockId?': 'string',
                          'outgoingEdgeId?': 'string',
                          'content?': 'string',
                          'value?': 'string',
                          'displayCondition?': type({
                            'isEnabled?': 'boolean',
                            'condition?': type({
                              'logicalOperator?': 'unknown',
                              'comparisons?': 'unknown',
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
                        'placeholder?': 'string',
                        'button?': 'string',
                        'clear?': 'string',
                        'skip?': 'string',
                        'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                      }),
                      'allowedFileTypes?': type({ 'isEnabled?': 'boolean', 'types?': 'string[]' }),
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
                          'logicalOperator?': 'unknown',
                          'comparisons?': 'unknown',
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
          ).or(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                        TypebotLinkSchema,
                      ),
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
                      id: 'string',
                      'blockId?': 'string',
                      'outgoingEdgeId?': 'string',
                      'content?': type({
                        'logicalOperator?': "'OR' | 'AND'",
                        'comparisons?': 'unknown[]',
                      }),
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
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'a'",
                  }),
                  type({
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'b'",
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
                        type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                              'credentialsId?': 'string',
                              'sheetId?': 'string',
                              'spreadsheetId?': 'string',
                              action: "'Get data from sheet'",
                              'referenceCell?': type({
                                'column?': 'string',
                                'value?': 'string',
                                id: 'string',
                              }),
                              'filter?': type({
                                'comparisons?': 'unknown[]',
                                'logicalOperator?': "'OR' | 'AND'",
                              }),
                              'cellsToExtract?': type(
                                type({
                                  'column?': 'unknown',
                                  'id?': 'unknown',
                                  'variableId?': 'unknown',
                                }),
                              ).array(),
                              'totalRowsToExtract?': "'All' | 'First' | 'Last' | 'Random'",
                            }),
                          ).or(InsertARowSchema),
                        ).or(
                          type({
                            'credentialsId?': 'string',
                            'sheetId?': 'string',
                            'spreadsheetId?': 'string',
                            action: "'Update a row'",
                            'cellsToUpsert?': type(
                              type({ 'column?': 'unknown', 'value?': 'unknown', 'id?': 'unknown' }),
                            ).array(),
                            'referenceCell?': type({
                              'column?': 'string',
                              'value?': 'string',
                              id: 'string',
                            }),
                            'filter?': type({
                              'comparisons?': 'unknown[]',
                              'logicalOperator?': "'OR' | 'AND'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'credentialsId?': 'string',
                          'sheetId?': 'string',
                          'spreadsheetId?': 'string',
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
                      'variablesForTest?': type(
                        type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                      ).array(),
                      'responseVariableMapping?': type(
                        type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                      ).array(),
                      'isCustomBody?': 'boolean',
                      'isExecutedOnClient?': 'boolean',
                      'webhook?': type({
                        id: 'string',
                        'queryParams?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'headers?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'method?':
                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                        'url?': 'string',
                        'body?': 'string',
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
                    'variablesForTest?': type(
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      id: 'string',
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'method?':
                        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                      'url?': 'string',
                      'body?': 'string',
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
                  'variablesForTest?': type(
                    type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                  ).array(),
                  'responseVariableMapping?': type(
                    type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                  ).array(),
                  'isCustomBody?': 'boolean',
                  'isExecutedOnClient?': 'boolean',
                  'webhook?': type({
                    id: 'string',
                    'queryParams?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'headers?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'method?':
                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                    'url?': 'string',
                    'body?': 'string',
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
                'variablesForTest?': type(
                  type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                ).array(),
                'responseVariableMapping?': type(
                  type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                ).array(),
                'isCustomBody?': 'boolean',
                'isExecutedOnClient?': 'boolean',
                'webhook?': type({
                  id: 'string',
                  'queryParams?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'headers?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'method?':
                    "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                  'url?': 'string',
                  'body?': 'string',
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
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  selectedThemeTemplateId: 'string | null',
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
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
})

export type V4Schema = typeof V4Schema.infer

export const V5Schema = type({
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
                  type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          id: 'string',
                          'blockId?': 'string',
                          'outgoingEdgeId?': 'string',
                          'content?': 'string',
                          'value?': 'string',
                          'displayCondition?': type({
                            'isEnabled?': 'boolean',
                            'condition?': type({
                              'logicalOperator?': 'unknown',
                              'comparisons?': 'unknown',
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
                        'placeholder?': 'string',
                        'button?': 'string',
                        'clear?': 'string',
                        'skip?': 'string',
                        'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                      }),
                      'allowedFileTypes?': type({ 'isEnabled?': 'boolean', 'types?': 'string[]' }),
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
                          'logicalOperator?': 'unknown',
                          'comparisons?': 'unknown',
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
          ).or(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                        TypebotLinkSchema,
                      ),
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
                      id: 'string',
                      'blockId?': 'string',
                      'outgoingEdgeId?': 'string',
                      'content?': type({
                        'logicalOperator?': "'OR' | 'AND'",
                        'comparisons?': 'unknown[]',
                      }),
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
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'a'",
                  }),
                  type({
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'b'",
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
                        type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                              'credentialsId?': 'string',
                              'sheetId?': 'string',
                              'spreadsheetId?': 'string',
                              action: "'Get data from sheet'",
                              'referenceCell?': type({
                                'column?': 'string',
                                'value?': 'string',
                                id: 'string',
                              }),
                              'filter?': type({
                                'comparisons?': 'unknown[]',
                                'logicalOperator?': "'OR' | 'AND'",
                              }),
                              'cellsToExtract?': type(
                                type({
                                  'column?': 'unknown',
                                  'id?': 'unknown',
                                  'variableId?': 'unknown',
                                }),
                              ).array(),
                              'totalRowsToExtract?': "'All' | 'First' | 'Last' | 'Random'",
                            }),
                          ).or(InsertARowSchema),
                        ).or(
                          type({
                            'credentialsId?': 'string',
                            'sheetId?': 'string',
                            'spreadsheetId?': 'string',
                            action: "'Update a row'",
                            'cellsToUpsert?': type(
                              type({ 'column?': 'unknown', 'value?': 'unknown', 'id?': 'unknown' }),
                            ).array(),
                            'referenceCell?': type({
                              'column?': 'string',
                              'value?': 'string',
                              id: 'string',
                            }),
                            'filter?': type({
                              'comparisons?': 'unknown[]',
                              'logicalOperator?': "'OR' | 'AND'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'credentialsId?': 'string',
                          'sheetId?': 'string',
                          'spreadsheetId?': 'string',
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
                      'variablesForTest?': type(
                        type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                      ).array(),
                      'responseVariableMapping?': type(
                        type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                      ).array(),
                      'isCustomBody?': 'boolean',
                      'isExecutedOnClient?': 'boolean',
                      'webhook?': type({
                        id: 'string',
                        'queryParams?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'headers?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'method?':
                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                        'url?': 'string',
                        'body?': 'string',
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
                    'variablesForTest?': type(
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      id: 'string',
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'method?':
                        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                      'url?': 'string',
                      'body?': 'string',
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
                  'variablesForTest?': type(
                    type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                  ).array(),
                  'responseVariableMapping?': type(
                    type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                  ).array(),
                  'isCustomBody?': 'boolean',
                  'isExecutedOnClient?': 'boolean',
                  'webhook?': type({
                    id: 'string',
                    'queryParams?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'headers?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'method?':
                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                    'url?': 'string',
                    'body?': 'string',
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
                'variablesForTest?': type(
                  type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                ).array(),
                'responseVariableMapping?': type(
                  type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                ).array(),
                'isCustomBody?': 'boolean',
                'isExecutedOnClient?': 'boolean',
                'webhook?': type({
                  id: 'string',
                  'queryParams?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'headers?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'method?':
                    "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                  'url?': 'string',
                  'body?': 'string',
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
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  selectedThemeTemplateId: 'string | null',
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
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
})

export type V5Schema = typeof V5Schema.infer

export const PublicTypebotV5Schema = type({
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
                  type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          id: 'string',
                          'blockId?': 'string',
                          'outgoingEdgeId?': 'string',
                          'content?': 'string',
                          'value?': 'string',
                          'displayCondition?': type({
                            'isEnabled?': 'boolean',
                            'condition?': type({
                              'logicalOperator?': 'unknown',
                              'comparisons?': 'unknown',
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
                        'placeholder?': 'string',
                        'button?': 'string',
                        'clear?': 'string',
                        'skip?': 'string',
                        'success?': type({ 'single?': 'string', 'multiple?': 'string' }),
                      }),
                      'allowedFileTypes?': type({ 'isEnabled?': 'boolean', 'types?': 'string[]' }),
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
                          'logicalOperator?': 'unknown',
                          'comparisons?': 'unknown',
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
          ).or(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                        TypebotLinkSchema,
                      ),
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
                      id: 'string',
                      'blockId?': 'string',
                      'outgoingEdgeId?': 'string',
                      'content?': type({
                        'logicalOperator?': "'OR' | 'AND'",
                        'comparisons?': 'unknown[]',
                      }),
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
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'a'",
                  }),
                  type({
                    id: 'string',
                    'blockId?': 'string',
                    'outgoingEdgeId?': 'string',
                    path: "'b'",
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
                        type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                              'credentialsId?': 'string',
                              'sheetId?': 'string',
                              'spreadsheetId?': 'string',
                              action: "'Get data from sheet'",
                              'referenceCell?': type({
                                'column?': 'string',
                                'value?': 'string',
                                id: 'string',
                              }),
                              'filter?': type({
                                'comparisons?': 'unknown[]',
                                'logicalOperator?': "'OR' | 'AND'",
                              }),
                              'cellsToExtract?': type(
                                type({
                                  'column?': 'unknown',
                                  'id?': 'unknown',
                                  'variableId?': 'unknown',
                                }),
                              ).array(),
                              'totalRowsToExtract?': "'All' | 'First' | 'Last' | 'Random'",
                            }),
                          ).or(InsertARowSchema),
                        ).or(
                          type({
                            'credentialsId?': 'string',
                            'sheetId?': 'string',
                            'spreadsheetId?': 'string',
                            action: "'Update a row'",
                            'cellsToUpsert?': type(
                              type({ 'column?': 'unknown', 'value?': 'unknown', 'id?': 'unknown' }),
                            ).array(),
                            'referenceCell?': type({
                              'column?': 'string',
                              'value?': 'string',
                              id: 'string',
                            }),
                            'filter?': type({
                              'comparisons?': 'unknown[]',
                              'logicalOperator?': "'OR' | 'AND'",
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'credentialsId?': 'string',
                          'sheetId?': 'string',
                          'spreadsheetId?': 'string',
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
                      'variablesForTest?': type(
                        type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                      ).array(),
                      'responseVariableMapping?': type(
                        type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                      ).array(),
                      'isCustomBody?': 'boolean',
                      'isExecutedOnClient?': 'boolean',
                      'webhook?': type({
                        id: 'string',
                        'queryParams?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'headers?': type(
                          type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                        ).array(),
                        'method?':
                          "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                        'url?': 'string',
                        'body?': 'string',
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
                    'variablesForTest?': type(
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      id: 'string',
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'method?':
                        "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                      'url?': 'string',
                      'body?': 'string',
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
                  'variablesForTest?': type(
                    type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                  ).array(),
                  'responseVariableMapping?': type(
                    type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                  ).array(),
                  'isCustomBody?': 'boolean',
                  'isExecutedOnClient?': 'boolean',
                  'webhook?': type({
                    id: 'string',
                    'queryParams?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'headers?': type(
                      type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                    ).array(),
                    'method?':
                      "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                    'url?': 'string',
                    'body?': 'string',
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
                'variablesForTest?': type(
                  type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                ).array(),
                'responseVariableMapping?': type(
                  type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                ).array(),
                'isCustomBody?': 'boolean',
                'isExecutedOnClient?': 'boolean',
                'webhook?': type({
                  id: 'string',
                  'queryParams?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'headers?': type(
                    type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                  ).array(),
                  'method?':
                    "'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'TRACE'",
                  'url?': 'string',
                  'body?': 'string',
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
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
    'publicShare?': type({ 'isEnabled?': 'boolean' }),
    'security?': type({ 'allowedOrigins?': 'string[]' }),
  }),
})

export type PublicTypebotV5Schema = typeof PublicTypebotV5Schema.infer

export const PublicTypebotV6Schema = type({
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
                    type(type(type(TextSchema).or(ImageSchema)).or(VideoSchema)).or(EmbedSchema),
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
                          type(type(type(CodeSchema).or(RedirectSchema)).or(SetVariableSchema)).or(
                            TypebotLinkSchema,
                          ),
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
                          type(type(ChatwootSchema).or(GoogleAnalyticsSchema)).or(OpenaiSchema),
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
                      type({ id: 'string', 'variableId?': 'string', 'value?': 'string' }),
                    ).array(),
                    'responseVariableMapping?': type(
                      type({ id: 'string', 'variableId?': 'string', 'bodyPath?': 'string' }),
                    ).array(),
                    'isCustomBody?': 'boolean',
                    'isExecutedOnClient?': 'boolean',
                    'webhook?': type({
                      'queryParams?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
                      'headers?': type(
                        type({ 'id?': 'unknown', 'key?': 'unknown', 'value?': 'unknown' }),
                      ).array(),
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
                                                              action: "'Create chat completion'",
                                                              'model?': 'string',
                                                              'messages?': type(
                                                                'unknown | unknown | unknown | unknown | unknown',
                                                              ).array(),
                                                              'tools?':
                                                                type('unknown | unknown').array(),
                                                              'temperature?': 'string | number',
                                                              'responseMapping?': type(
                                                                type({
                                                                  'item?': 'unknown',
                                                                  'variableId?': 'unknown',
                                                                }),
                                                              ).array(),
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
      from: type(type({ blockId: 'string', 'itemId?': 'string', 'pathId?': 'string' })).or(
        type({ eventId: 'string' }),
      ),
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
  settings: type({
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
      'webhookForwardingEventTypes?': type("'all' | 'errorStatuses' | 'marketingStatuses'").array(),
    }),
    'publicShare?': type({ 'isEnabled?': 'boolean' }),
    'security?': type({ 'allowedOrigins?': 'string[]' }),
  }),
})

export type PublicTypebotV6Schema = typeof PublicTypebotV6Schema.infer
