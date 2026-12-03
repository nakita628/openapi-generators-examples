import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StartSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'start'",
  label: 'string',
})

export type Start = typeof StartSchema.infer

export const TextSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'text'",
  'content?': type({ 'html?': 'string', 'richText?': 'unknown[]', 'plainText?': 'string' }),
})

export type Text = typeof TextSchema.infer

export const ImageSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'image'",
  'content?': type({
    'url?': 'string',
    'clickLink?': type({ 'url?': 'string', 'alt?': 'string' }),
  }),
})

export type Image = typeof ImageSchema.infer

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

export type Video = typeof VideoSchema.infer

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

export type Embed = typeof EmbedSchema.infer

export const AudioSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'audio'",
  'content?': type({ 'url?': 'string', 'isAutoplayEnabled?': 'boolean' }),
})

export type Audio = typeof AudioSchema.infer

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

export type TextInput = typeof TextInputSchema.infer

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

export type EmailInput = typeof EmailInputSchema.infer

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

export type NumberInput = typeof NumberInputSchema.infer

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

export type UrlInput = typeof UrlInputSchema.infer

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

export type PhoneNumberInput = typeof PhoneNumberInputSchema.infer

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

export type DateInput = typeof DateInputSchema.infer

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

export type TimeInput = typeof TimeInputSchema.infer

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

export type PaymentInput = typeof PaymentInputSchema.infer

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

export type RatingInput = typeof RatingInputSchema.infer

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

export type Cards = typeof CardsSchema.infer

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

export type ChoiceInput = typeof ChoiceInputSchema.infer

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

export type FileInput = typeof FileInputSchema.infer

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

export type PictureChoiceInput = typeof PictureChoiceInputSchema.infer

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

export type Code = typeof CodeSchema.infer

export const RedirectSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Redirect'",
  'options?': type({ 'url?': 'string', 'isNewTab?': 'boolean' }),
})

export type Redirect = typeof RedirectSchema.infer

export const CustomSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  'expressionToEvaluate?': 'string',
  'isCode?': 'boolean',
  'expressionDescription?': 'string',
  'saveErrorInVariableId?': 'string',
  type: "'Custom'",
})

export type Custom = typeof CustomSchema.infer

export const NowSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type Now = typeof NowSchema.infer

export const TodaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type Today = typeof TodaySchema.infer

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

export type MapItemWithSameIndex = typeof MapItemWithSameIndexSchema.infer

export const AppendValuesSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Append value(s)'",
  'item?': 'string',
})

export type AppendValues = typeof AppendValuesSchema.infer

export const PopSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Pop' | 'Shift'",
  'saveItemInVariableId?': 'string',
})

export type Pop = typeof PopSchema.infer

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

export type SetVariable = typeof SetVariableSchema.infer

export const TypebotLinkSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Typebot link'",
  'options?': type({ 'typebotId?': 'string', 'groupId?': 'string', 'mergeResults?': 'boolean' }),
})

export type TypebotLink = typeof TypebotLinkSchema.infer

export const WaitSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Wait'",
  'options?': type({ 'secondsToWaitFor?': 'string', 'shouldPause?': 'boolean' }),
})

export type Wait = typeof WaitSchema.infer

export const JumpSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'Jump'",
  'options?': type({ 'groupId?': 'string', 'blockId?': 'string' }),
})

export type Jump = typeof JumpSchema.infer

export const ReturnSchema = type({ id: 'string', 'outgoingEdgeId?': 'string', type: "'Return'" })

export type Return = typeof ReturnSchema.infer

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

export type Condition = typeof ConditionSchema.infer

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

export type AbTest = typeof AbTestSchema.infer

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

export type Webhook = typeof WebhookSchema.infer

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

export type Chatwoot = typeof ChatwootSchema.infer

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

export type GoogleAnalytics = typeof GoogleAnalyticsSchema.infer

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

export type CreateChatCompletion = typeof CreateChatCompletionSchema.infer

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

export type CreateImage = typeof CreateImageSchema.infer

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

export type CreateSpeech = typeof CreateSpeechSchema.infer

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

export type Openai = typeof OpenaiSchema.infer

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

export type Email = typeof EmailSchema.infer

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

export type Lead = typeof LeadSchema.infer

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

export type Pixel = typeof PixelSchema.infer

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

export type GetDataFromSheet = typeof GetDataFromSheetSchema.infer

export const InsertARowSchema = type({
  'credentialsId?': 'string',
  'sheetId?': 'string',
  'spreadsheetId?': 'string',
  action: "'Insert a row'",
  'cellsToInsert?': type(type({ 'column?': 'string', 'value?': 'string', id: 'string' })).array(),
})

export type InsertARow = typeof InsertARowSchema.infer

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

export type UpdateARow = typeof UpdateARowSchema.infer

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

export type GoogleSheets = typeof GoogleSheetsSchema.infer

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

export type MakeCom = typeof MakeComSchema.infer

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

export type Pabbly = typeof PabblySchema.infer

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

export type Zapier = typeof ZapierSchema.infer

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

export type AskAssistant = typeof AskAssistantSchema.infer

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

export type AskModel = typeof AskModelSchema.infer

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

export type GenerateVariables = typeof GenerateVariablesSchema.infer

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

export type CreateTranscription = typeof CreateTranscriptionSchema.infer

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

export type BookEvent = typeof BookEventSchema.infer

export const CalComSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'cal-com'",
  'options?': type(
    type({ 'baseUrl?': 'string', 'credentialsId?': 'string', 'action?': 'unknown' }),
  ).or(BookEventSchema),
})

export type CalCom = typeof CalComSchema.infer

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

export type SendMessage = typeof SendMessageSchema.infer

export const ChatNodeSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'chat-node'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    SendMessageSchema,
  ),
})

export type ChatNode = typeof ChatNodeSchema.infer

export const GenerateAQrCodeSchema = type({
  'credentialsId?': 'string',
  action: "'Generate a QR Code'",
  'data?': 'string',
  'saveUrlInVariableId?': 'string',
})

export type GenerateAQrCode = typeof GenerateAQrCodeSchema.infer

export const QrCodeSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'qr-code'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    GenerateAQrCodeSchema,
  ),
})

export type QrCode = typeof QrCodeSchema.infer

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

export type CreateChatMessage = typeof CreateChatMessageSchema.infer

export const QueryKnowledgeBaseSchema = type({
  'credentialsId?': 'string',
  action: "'Query Knowledge Base'",
  'datasetId?': 'string',
  'query?': 'string',
  'responseMapping?': type(
    type({ 'item?': "'Retrieved chunks'", 'variableId?': 'string' }),
  ).array(),
})

export type QueryKnowledgeBase = typeof QueryKnowledgeBaseSchema.infer

export const DifyAiSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'dify-ai'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(CreateChatMessageSchema),
  ).or(QueryKnowledgeBaseSchema),
})

export type DifyAi = typeof DifyAiSchema.infer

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

export type Mistral = typeof MistralSchema.infer

export const ConvertTextToSpeechSchema = type({
  'credentialsId?': 'string',
  action: "'Convert text to speech'",
  'text?': 'string',
  'voiceId?': 'string',
  'modelId?': 'string',
  'saveUrlInVariableId?': 'string',
})

export type ConvertTextToSpeech = typeof ConvertTextToSpeechSchema.infer

export const ElevenlabsSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'elevenlabs'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    ConvertTextToSpeechSchema,
  ),
})

export type Elevenlabs = typeof ElevenlabsSchema.infer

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

export type Anthropic = typeof AnthropicSchema.infer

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

export type TogetherAi = typeof TogetherAiSchema.infer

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

export type OpenRouter = typeof OpenRouterSchema.infer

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

export type SearchRecords = typeof SearchRecordsSchema.infer

export const CreateRecordSchema = type({
  'credentialsId?': 'string',
  action: "'Create Record'",
  'tableId?': 'string',
  'fields?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type CreateRecord = typeof CreateRecordSchema.infer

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

export type UpdateExistingRecord = typeof UpdateExistingRecordSchema.infer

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

export type Nocodb = typeof NocodbSchema.infer

export const AliasSchema = type({
  'credentialsId?': 'string',
  action: "'Alias'",
  'userId?': 'string',
  'previousId?': 'string',
})

export type Alias = typeof AliasSchema.infer

export const IdentifyUserSchema = type({
  'credentialsId?': 'string',
  action: "'Identify User'",
  'userId?': 'string',
  'email?': 'string',
  'traits?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type IdentifyUser = typeof IdentifyUserSchema.infer

export const PageSchema = type({
  'credentialsId?': 'string',
  action: "'Page'",
  'userId?': 'string',
  'name?': 'string',
  'category?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type Page = typeof PageSchema.infer

export const TrackSchema = type({
  'credentialsId?': 'string',
  action: "'Track'",
  'eventName?': 'string',
  'userId?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type Track = typeof TrackSchema.infer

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

export type Segment = typeof SegmentSchema.infer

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

export type Groq = typeof GroqSchema.infer

export const OpenWebWidgetSchema = type({
  'credentialsId?': 'string',
  action: "'Open Web Widget'",
  'userId?': 'string',
  'name?': 'string',
  'email?': 'string',
  'webWidgetKey?': 'string',
})

export type OpenWebWidget = typeof OpenWebWidgetSchema.infer

export const ZendeskSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'zendesk'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
    OpenWebWidgetSchema,
  ),
})

export type Zendesk = typeof ZendeskSchema.infer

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

export type Capture = typeof CaptureSchema.infer

export const IdentifyGroupSchema = type({
  'credentialsId?': 'string',
  action: "'Identify Group'",
  'distinctId?': 'string',
  'groupType?': 'string',
  'groupKey?': 'string',
  'properties?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
})

export type IdentifyGroup = typeof IdentifyGroupSchema.infer

export const PosthogSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'posthog'",
  'options?': type(
    type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(CaptureSchema),
  ).or(IdentifyGroupSchema),
})

export type Posthog = typeof PosthogSchema.infer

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

export type Perplexity = typeof PerplexitySchema.infer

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

export type Deepseek = typeof DeepseekSchema.infer

export const EmployeeIdSchema = type({ type: "'Employee ID'", 'employeeId?': 'string' })

export type EmployeeId = typeof EmployeeIdSchema.infer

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

export type GetUsers = typeof GetUsersSchema.infer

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

export type SendFeedEvent = typeof SendFeedEventSchema.infer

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

export type SendChatMessage = typeof SendChatMessageSchema.infer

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

export type Blink = typeof BlinkSchema.infer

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

export type SendEmail = typeof SendEmailSchema.infer

export const GmailSchema = type({
  id: 'string',
  'outgoingEdgeId?': 'string',
  type: "'gmail'",
  'options?': type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(SendEmailSchema),
})

export type Gmail = typeof GmailSchema.infer

export const GoogleSchema = type({ type: "'Google'", 'family?': 'string' })

export type Google = typeof GoogleSchema.infer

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

export type V6 = typeof V6Schema.infer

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

export type V61 = typeof V61Schema.infer

export const YesterdaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type Yesterday = typeof YesterdaySchema.infer

export const TomorrowSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Now' | 'Yesterday' | 'Tomorrow'",
  'timeZone?': 'string',
})

export type Tomorrow = typeof TomorrowSchema.infer

export const MomentOfTheDaySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type MomentOfTheDay = typeof MomentOfTheDaySchema.infer

export const EmptySchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type Empty = typeof EmptySchema.infer

export const EnvironmentNameSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const UserIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type UserId = typeof UserIdSchema.infer

export const ResultIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ResultId = typeof ResultIdSchema.infer

export const RandomIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type RandomId = typeof RandomIdSchema.infer

export const PhoneNumberSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const ContactNameSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ContactName = typeof ContactNameSchema.infer

export const TranscriptSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type Transcript = typeof TranscriptSchema.infer

export const ReferralClickIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ReferralClickId = typeof ReferralClickIdSchema.infer

export const ReferralSourceIdSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type ReferralSourceId = typeof ReferralSourceIdSchema.infer

export const DeviceTypeSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Today' | 'Moment of the day' | 'Empty' | 'Environment name' | 'User ID' | 'Result ID' | 'Random ID' | 'Phone number' | 'Contact name' | 'Transcript' | 'Referral Click ID' | 'Referral Source ID' | 'Device type'",
})

export type DeviceType = typeof DeviceTypeSchema.infer

export const ShiftSchema = type({
  'variableId?': 'string',
  'isExecutedOnClient?': 'boolean',
  type: "'Pop' | 'Shift'",
  'saveItemInVariableId?': 'string',
})

export type Shift = typeof ShiftSchema.infer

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

export type Contact = typeof ContactSchema.infer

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

export type Completeregistration = typeof CompleteregistrationSchema.infer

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

export type Schedule = typeof ScheduleSchema.infer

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

export type Submitapplication = typeof SubmitapplicationSchema.infer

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

export type Viewcontent = typeof ViewcontentSchema.infer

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

export type Addpaymentinfo = typeof AddpaymentinfoSchema.infer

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

export type Addtocart = typeof AddtocartSchema.infer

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

export type Addtowishlist = typeof AddtowishlistSchema.infer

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

export type Customizeproduct = typeof CustomizeproductSchema.infer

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

export type Donate = typeof DonateSchema.infer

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

export type Findlocation = typeof FindlocationSchema.infer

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

export type Initiatecheckout = typeof InitiatecheckoutSchema.infer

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

export type Purchase = typeof PurchaseSchema.infer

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

export type Search = typeof SearchSchema.infer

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

export type Starttrial = typeof StarttrialSchema.infer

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

export type Subscribe = typeof SubscribeSchema.infer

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

export type V3 = typeof V3Schema.infer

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

export type V4 = typeof V4Schema.infer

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

export type V5 = typeof V5Schema.infer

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

export type PublicTypebotV5 = typeof PublicTypebotV5Schema.infer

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

export type PublicTypebotV6 = typeof PublicTypebotV6Schema.infer

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getV1TypebotsTypebotIdLinkedTypebotsHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                                      'options?': 'unknown | unknown | unknown | unknown',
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
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
                'value?': type(type('string').or(type('string | null').array())).or('null'),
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
                                              type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                                        'options?': 'unknown | unknown | unknown | unknown',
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
                            type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
                                                    'options?': 'unknown | unknown | unknown',
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  id: 'string',
                                                  'outgoingEdgeId?': 'string',
                                                  type: "'mistral'",
                                                  'options?': 'unknown | unknown | unknown',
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
                'value?': type(type('string').or(type('string | null').array())).or('null'),
              }),
            ).array(),
            name: 'string',
          }),
        ),
      ).array(),
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdAnalyticsInDepthDataHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeFilter?':
        "'today' | 'last7Days' | 'last30Days' | 'monthToDate' | 'lastMonth' | 'yearToDate' | 'allTime'",
      'timeZone?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      totalAnswers: type(type({ blockId: 'string', 'itemId?': 'string', total: 'number' })).array(),
      offDefaultPathVisitedEdges: type(
        type({
          id: 'string',
          total: 'number',
          to: type(type({ groupId: 'string', 'blockId?': 'string' })).or('null'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdAnalyticsStatsHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeFilter?':
        "'today' | 'last7Days' | 'last30Days' | 'monthToDate' | 'lastMonth' | 'yearToDate' | 'allTime'",
      'timeZone?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      stats: type({ totalViews: 'number', totalStarts: 'number', totalCompleted: 'number' }),
    })['~standard'],
  },
})

export const patchV1WorkspacesWorkspaceIdSpacesSpaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type(
        type('unknown').narrow((data) => typeof data !== 'string' || data.length >= 1),
      ).or('null'),
      'icon?': 'string | string | null | null',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type('unknown | unknown')['~standard'] },
})

export const getV1WorkspacesHandler = defineHandler({
  response: {
    '~standard': type({
      workspaces: type(
        type({
          id: 'string',
          name: 'string',
          icon: 'string | null',
          plan: "'FREE' | 'STARTER' | 'PRO' | 'LIFETIME' | 'OFFERED' | 'CUSTOM' | 'UNLIMITED' | 'ENTERPRISE'",
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1WorkspacesHandler = defineHandler({
  json: { '~standard': type({ 'icon?': 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ message: 'string' })['~standard'] },
})

export const patchV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'name?': 'string', 'icon?': 'string' })['~standard'] },
  response: {
    '~standard': type({ workspace: type({ name: 'string', icon: 'string | null' }) })['~standard'],
  },
})

export const getV1WorkspacesWorkspaceIdMembersHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      members: type(
        type({
          workspaceId: 'string',
          userId: 'string',
          user: type({ name: 'string | null', email: 'string | null', image: 'string | null' }),
          role: "'ADMIN' | 'MEMBER' | 'GUEST'",
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1WorkspacesWorkspaceIdInvitationsHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1TypebotsHandler = defineHandler({
  query: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
      'folderId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV1TypebotsHandler = defineHandler({
  json: {
    '~standard': type({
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
                                                                    'responseMapping?': 'unknown[]',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                                          type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                                                    'messages?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'tools?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'temperature?': 'unknown',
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
                                                                'credentialsId?': 'string',
                                                                action: "'Ask Model'",
                                                                'model?': 'string',
                                                                'message?': 'string',
                                                                'instructions?': 'string',
                                                                'responseIdVariableId?': 'string',
                                                                'fileSearchVectorStoreIds?':
                                                                  type('unknown | null').array(),
                                                                'fileSearchMaxNumResults?':
                                                                  'unknown',
                                                                'fileSearchScoreThreshold?':
                                                                  'unknown',
                                                                'webSearchEnabled?': 'boolean',
                                                                'codeInterpreterEnabled?':
                                                                  'boolean',
                                                                'functions?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'baseUrl?': 'string',
                                                              'apiVersion?': 'string',
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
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
                                                            'saveUrlInVariableId?': 'string',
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
                                                      'conversationVariableId?': 'string',
                                                      'user?': 'string',
                                                      'inputs?': type('unknown | null').array(),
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
                                                    'messages?': type('unknown | null').array(),
                                                    'tools?': type('unknown | null').array(),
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
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'systemMessage?': 'string',
                                                'temperature?': 'unknown',
                                                'maxTokens?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'credentialsId?': 'string',
                                              action: "'Generate variables'",
                                              'model?': 'string',
                                              'prompt?': 'string',
                                              'variablesToExtract?': type('unknown | null').array(),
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                ).or(NocodbSchema),
                              ).or(SegmentSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'groq'",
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
                            type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
                              GetUsersSchema,
                            ),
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
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'migrateToLatestVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If enabled, the typebot will be converted to the latest schema version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
                                                                      'responseMapping?': 'unknown',
                                                                    }),
                                                                  ),
                                                                ).or(AskAssistantSchema),
                                                              ).or(
                                                                type({
                                                                  'baseUrl?': 'unknown',
                                                                  'apiVersion?': 'unknown',
                                                                  'credentialsId?': 'unknown',
                                                                  'action?': 'unknown',
                                                                  'model?': 'unknown',
                                                                  'message?': 'unknown',
                                                                  'instructions?': 'unknown',
                                                                  'responseIdVariableId?':
                                                                    'unknown',
                                                                  'fileSearchVectorStoreIds?':
                                                                    'unknown',
                                                                  'fileSearchMaxNumResults?':
                                                                    'unknown',
                                                                  'fileSearchScoreThreshold?':
                                                                    'unknown',
                                                                  'webSearchEnabled?': 'unknown',
                                                                  'codeInterpreterEnabled?':
                                                                    'unknown',
                                                                  'functions?': 'unknown',
                                                                  'temperature?': 'unknown',
                                                                  'responseMapping?': 'unknown',
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                'baseUrl?': 'unknown',
                                                                'apiVersion?': 'unknown',
                                                                'credentialsId?': 'unknown',
                                                                'action?': 'unknown',
                                                                'model?': 'unknown',
                                                                'prompt?': 'unknown',
                                                                'variablesToExtract?': 'unknown',
                                                              }),
                                                            ),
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
                                                        'conversationVariableId?': 'unknown',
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
                            ).or(ZendeskSchema),
                          ).or(PosthogSchema),
                        ).or(
                          type({
                            id: 'string',
                            'outgoingEdgeId?': 'string',
                            type: "'perplexity'",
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
                              type(type({ 'credentialsId?': 'unknown', 'action?': 'unknown' })).or(
                                GetUsersSchema,
                              ),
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
                                          type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                        type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
    })['~standard'],
  },
})

export const deleteV1TypebotsTypebotIdHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ message: "'success'" })['~standard'] },
})

export const patchV1TypebotsTypebotIdHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
                                                                      'responseMapping?': 'unknown',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                                          type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                                                    'messages?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'tools?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'temperature?': 'unknown',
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
                                                                'credentialsId?': 'string',
                                                                action: "'Ask Model'",
                                                                'model?': 'string',
                                                                'message?': 'string',
                                                                'instructions?': 'string',
                                                                'responseIdVariableId?': 'string',
                                                                'fileSearchVectorStoreIds?':
                                                                  type('unknown | null').array(),
                                                                'fileSearchMaxNumResults?':
                                                                  'unknown',
                                                                'fileSearchScoreThreshold?':
                                                                  'unknown',
                                                                'webSearchEnabled?': 'boolean',
                                                                'codeInterpreterEnabled?':
                                                                  'boolean',
                                                                'functions?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'baseUrl?': 'string',
                                                              'apiVersion?': 'string',
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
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
                                                            'saveUrlInVariableId?': 'string',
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
                                                      'conversationVariableId?': 'string',
                                                      'user?': 'string',
                                                      'inputs?': type('unknown | null').array(),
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
                                                    'messages?': type('unknown | null').array(),
                                                    'tools?': type('unknown | null').array(),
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
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'systemMessage?': 'string',
                                                'temperature?': 'unknown',
                                                'maxTokens?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'credentialsId?': 'string',
                                              action: "'Generate variables'",
                                              'model?': 'string',
                                              'prompt?': 'string',
                                              'variablesToExtract?': type('unknown | null').array(),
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                ).or(NocodbSchema),
                              ).or(SegmentSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'groq'",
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
                            type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
                              GetUsersSchema,
                            ),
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
    })['~standard'],
  },
})

export const postV1TypebotsTypebotIdPublishHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      message: "'success'",
      'warnings?': type(type({ type: "'trademarkInfringement'", trademark: 'string' })).array(),
    })['~standard'],
  },
})

export const postV1TypebotsTypebotIdUnpublishHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ message: "'success'" })['~standard'] },
})

export const getV1TypebotsTypebotIdPublishedTypebotHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'migrateToLatestVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If enabled, the typebot will be converted to the latest schema version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                                              type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                            type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
                                                                ).or(
                                                                  type({
                                                                    'baseUrl?': 'unknown',
                                                                    'apiVersion?': 'unknown',
                                                                    'credentialsId?': 'unknown',
                                                                    'action?': 'unknown',
                                                                    'model?': 'unknown',
                                                                    'message?': 'unknown',
                                                                    'instructions?': 'unknown',
                                                                    'responseIdVariableId?':
                                                                      'unknown',
                                                                    'fileSearchVectorStoreIds?':
                                                                      'unknown',
                                                                    'fileSearchMaxNumResults?':
                                                                      'unknown',
                                                                    'fileSearchScoreThreshold?':
                                                                      'unknown',
                                                                    'webSearchEnabled?': 'unknown',
                                                                    'codeInterpreterEnabled?':
                                                                      'unknown',
                                                                    'functions?': 'unknown',
                                                                    'temperature?': 'unknown',
                                                                    'responseMapping?': 'unknown',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  'baseUrl?': 'unknown',
                                                                  'apiVersion?': 'unknown',
                                                                  'credentialsId?': 'unknown',
                                                                  'action?': 'unknown',
                                                                  'model?': 'unknown',
                                                                  'prompt?': 'unknown',
                                                                  'variablesToExtract?': 'unknown',
                                                                }),
                                                              ),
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
                                                          'conversationVariableId?': 'unknown',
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
                              ).or(ZendeskSchema),
                            ).or(PosthogSchema),
                          ).or(
                            type({
                              id: 'string',
                              'outgoingEdgeId?': 'string',
                              type: "'perplexity'",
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
                                  type({ 'credentialsId?': 'unknown', 'action?': 'unknown' }),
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
                                            type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                          type: type("'Webhook'").describe('Legacy name for HTTP Request block'),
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
    })['~standard'],
  },
})

export const postV1TypebotsImportHandler = defineHandler({
  json: {
    '~standard': type({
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
                                                                      'responseMapping?': 'unknown',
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                                          type(type(TextInputSchema).or(EmailInputSchema)).or(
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                                                    'messages?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'tools?':
                                                                      type(
                                                                        'unknown | null',
                                                                      ).array(),
                                                                    'temperature?': 'unknown',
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
                                                                'credentialsId?': 'string',
                                                                action: "'Ask Model'",
                                                                'model?': 'string',
                                                                'message?': 'string',
                                                                'instructions?': 'string',
                                                                'responseIdVariableId?': 'string',
                                                                'fileSearchVectorStoreIds?':
                                                                  type('unknown | null').array(),
                                                                'fileSearchMaxNumResults?':
                                                                  'unknown',
                                                                'fileSearchScoreThreshold?':
                                                                  'unknown',
                                                                'webSearchEnabled?': 'boolean',
                                                                'codeInterpreterEnabled?':
                                                                  'boolean',
                                                                'functions?':
                                                                  type('unknown | null').array(),
                                                                'temperature?': 'unknown',
                                                                'responseMapping?':
                                                                  type('unknown | null').array(),
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'baseUrl?': 'string',
                                                              'apiVersion?': 'string',
                                                              'credentialsId?': 'string',
                                                              action: "'Generate variables'",
                                                              'model?': 'string',
                                                              'prompt?': 'string',
                                                              'variablesToExtract?':
                                                                type('unknown | null').array(),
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
                                                            'saveUrlInVariableId?': 'string',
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
                                                      'conversationVariableId?': 'string',
                                                      'user?': 'string',
                                                      'inputs?': type('unknown | null').array(),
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
                                                    'messages?': type('unknown | null').array(),
                                                    'tools?': type('unknown | null').array(),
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
                                                'messages?': type('unknown | null').array(),
                                                'tools?': type('unknown | null').array(),
                                                'systemMessage?': 'string',
                                                'temperature?': 'unknown',
                                                'maxTokens?': 'unknown',
                                                'responseMapping?': type('unknown | null').array(),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'credentialsId?': 'string',
                                              action: "'Generate variables'",
                                              'model?': 'string',
                                              'prompt?': 'string',
                                              'variablesToExtract?': type('unknown | null').array(),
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
                                            'responseMapping?': type('unknown | null').array(),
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
                                ).or(NocodbSchema),
                              ).or(SegmentSchema),
                            ).or(
                              type({
                                id: 'string',
                                'outgoingEdgeId?': 'string',
                                type: "'groq'",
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
                            type(type({ 'credentialsId?': 'string', 'action?': 'unknown' })).or(
                              GetUsersSchema,
                            ),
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
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdWebhookBlocksHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      webhookBlocks: type(
        type({
          id: 'string',
          type: "'Webhook' | 'Zapier' | 'Make.com' | 'Pabbly'",
          label: 'string',
          'url?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string', blockId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      resultExample: type({ '[string]': 'unknown' }).describe('Can contain any fields.'),
    })['~standard'],
  },
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string', blockId: 'string' })['~standard'] },
  json: { '~standard': type({ url: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string', url: 'string | null' })['~standard'] },
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string', blockId: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string', url: 'string | null' })['~standard'] },
})

export const getV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
            type({ blockId: 'string', content: 'string', 'attachedFileUrls?': 'string[]' }),
          ).array(),
        }),
      ).array(),
      'nextCursor?': 'number | null',
    })['~standard'],
  },
})

export const deleteV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resultIds?': type('string').describe(
        'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown | unknown')['~standard'] },
})

export const getV1TypebotsTypebotIdResultsResultIdHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
      resultId: type('string').describe(
        'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
          type({ blockId: 'string', content: 'string', 'attachedFileUrls?': 'string[]' }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdResultsResultIdTranscriptHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
      resultId: type('string').describe(
        'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdResultsResultIdLogsHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
      resultId: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1ThemeTemplatesHandler = defineHandler({
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      ).array(),
    })['~standard'],
  },
})

export const putV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: { '~standard': type({ themeTemplateId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
        workspaceId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const deleteV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: { '~standard': type({ themeTemplateId: 'string' })['~standard'] },
  json: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
        workspaceId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const getV1TypebotsTypebotIdCollaboratorsHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
          user: type({ name: 'string | null', image: 'string | null', email: 'string | null' }),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1CustomDomainsHandler = defineHandler({
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      customDomains: type(
        type({
          'name?': 'unknown',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1CustomDomainsHandler = defineHandler({
  json: { '~standard': type({ workspaceId: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      customDomain: type({
        'name?': 'unknown',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    })['~standard'],
  },
})

export const deleteV1CustomDomainsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': type({ message: "'success'" })['~standard'] },
})

export const getV1CustomDomainsNameVerifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1WhatsappPreviewWebhookHandler = defineHandler({
  query: {
    '~standard': type({ 'hub.challenge': 'string', 'hub.verify_token': 'string' })['~standard'],
  },
  response: { '~standard': type('number')['~standard'] },
})

export const postV1WhatsappPreviewWebhookHandler = defineHandler({
  header: { '~standard': type({ 'x-hub-signature-256?': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type("'Message received'")['~standard'] },
})

export const postV1TypebotsTypebotIdWhatsappStartPreviewHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      to: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'startFrom?': type(type({ type: "'group'", groupId: 'string' })).or(
        type({ type: "'event'", eventId: 'string' }),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ message: 'string' })['~standard'] },
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string' })['~standard'] },
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string' })['~standard'] },
  json: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      workspaceId: 'string',
      folder: type({ 'name?': 'string', 'parentFolderId?': 'string | null' }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1FoldersHandler = defineHandler({
  query: { '~standard': type({ workspaceId: 'string', 'parentFolderId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      folders: type(
        type({
          id: 'string',
          name: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1FoldersHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string').and(/^[0-9a-z]+$/),
      'folderName?': 'string',
      workspaceId: 'string',
      'parentFolderId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1UsersMeHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1UsersMeApiTokensHandler = defineHandler({
  response: {
    '~standard': type({
      apiTokens: type(
        type({
          id: 'string',
          name: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1UsersMeApiTokensHandler = defineHandler({
  json: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      apiToken: type({
        id: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        token: 'string',
      }),
    })['~standard'],
  },
})

export const deleteV1UsersMeApiTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      apiToken: type({
        id: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        token: 'string',
        ownerId: 'string',
      }),
    })['~standard'],
  },
})

export const postV1SessionsSessionIdContinueChatHandler = defineHandler({
  param: {
    '~standard': type({
      sessionId: type('string').describe(
        'The session ID you got from the [startChat](./start-chat) response.',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                      content: type(type({ type: "'richText'", 'richText?': 'unknown' })).or(
                        type({ type: "'markdown'", markdown: 'string' }),
                      ),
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
                initFunction: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
                      'customIcon?': type({ 'isEnabled?': 'boolean', 'svg?': 'string' }),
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
                                  redirect: type({ 'url?': 'string', 'isNewTab?': 'boolean' }),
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
              codeToExecute: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
    })['~standard'],
  },
})

export const postV1TypebotsTypebotIdPreviewStartChatHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: type('string').describe(
        "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                      content: type(type({ type: "'richText'", 'richText?': 'unknown' })).or(
                        type({ type: "'markdown'", markdown: 'string' }),
                      ),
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
                initFunction: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
                      'customIcon?': type({ 'isEnabled?': 'boolean', 'svg?': 'string' }),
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
                                  redirect: type({ 'url?': 'string', 'isNewTab?': 'boolean' }),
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
              codeToExecute: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
    })['~standard'],
  },
})

export const postV1TemplatesTemplateSlugPreviewStartChatHandler = defineHandler({
  param: { '~standard': type({ templateSlug: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
                      content: type(type({ type: "'richText'", 'richText?': 'unknown' })).or(
                        type({ type: "'markdown'", markdown: 'string' }),
                      ),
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
                initFunction: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
                      'customIcon?': type({ 'isEnabled?': 'boolean', 'svg?': 'string' }),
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
                                  redirect: type({ 'url?': 'string', 'isNewTab?': 'boolean' }),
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
              codeToExecute: type({ args: type({ '[string]': 'unknown' }), content: 'string' }),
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
    })['~standard'],
  },
})

export const getV1BillingUsageHandler = defineHandler({
  query: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      totalChatsUsed: 'number',
      resetsAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getV1BillingInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      workspaceId: type('string').describe(
        '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      invoices: type(
        type({
          id: 'string',
          url: 'string',
          amount: 'number',
          currency: 'string',
          date: 'number | null',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameHandler = defineHandler({
  param: {
    '~standard': type({
      typebotId: 'string',
      resultId: 'string',
      blockId: 'string',
      fileName: 'string',
    })['~standard'],
  },
})

export const getTypebotsTypebotIdWhatsappMediaMediaIdHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string', mediaId: 'string' })['~standard'] },
})

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaIdHandler = defineHandler({
  param: { '~standard': type({ typebotId: 'string', mediaId: 'string' })['~standard'] },
})

export const postEmailsUnsubscribeHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string', 'token?': 'string' })['~standard'] },
  response: { '~standard': type({ message: 'string' })['~standard'] },
})

export const postEmailsUnsubscribeResubscribeHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string', 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: "'resubscribed' | 'already-subscribed' | 'blocked' | 'unknown' | 'invalid'",
    })['~standard'],
  },
})

export const postMockFailHandler = defineHandler({
  response: { '~standard': type('unknown | unknown')['~standard'] },
})

export const postMockMirrorBodyHandler = defineHandler({
  response: { '~standard': type('unknown | unknown')['~standard'] },
})

export const getS3PrivateRestHandler = defineHandler({
  param: { '~standard': type({ rest: 'string' })['~standard'] },
})

export const postV3GenerateUploadUrlHandler = defineHandler({
  json: {
    '~standard': type({
      sessionId: 'string',
      blockId: 'string',
      fileName: 'string',
      'fileType?': 'string',
      'fileSize?': 'number',
    })['~standard'],
  },
  response: {
    '~standard': type({
      presignedUrl: 'string',
      formData: type({ '[string]': 'string' }),
      'fileType?': 'string',
      'maxFileSize?': 'number',
      fileUrl: 'string',
    })['~standard'],
  },
})

export const getCredentialsGoogleSheetsConsentUrlHandler = defineHandler({
  query: {
    '~standard': type({
      'redirectUrl?': 'string',
      workspaceId: 'string',
      'typebotId?': 'string',
      'blockId?': 'string',
    })['~standard'],
  },
})

export const getCredentialsGoogleSheetsCallbackHandler = defineHandler({
  query: { '~standard': type({ code: 'string', state: 'string' })['~standard'] },
})

export const postResendWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'svix-id': 'string',
      'svix-timestamp': 'string',
      'svix-signature': 'string',
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type({ message: 'string' })['~standard'] },
})

export const getBlockTypeOauthAuthorizeHandler = defineHandler({
  param: { '~standard': type({ blockType: 'string' })['~standard'] },
  query: { '~standard': type({ 'clientId?': 'string', 'state?': 'string' })['~standard'] },
})

export const postStripeWebhookHandler = defineHandler({
  header: { '~standard': type({ 'stripe-signature': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type({ message: 'string' })['~standard'] },
})
