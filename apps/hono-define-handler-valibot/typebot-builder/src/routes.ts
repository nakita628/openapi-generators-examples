import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StartSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('start'),
  label: v.string(),
})

export type Start = v.InferOutput<typeof StartSchema>

export const TextSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('text'),
  content: v.optional(
    v.partial(v.object({ html: v.string(), richText: v.array(v.any()), plainText: v.string() })),
  ),
})

export type Text = v.InferOutput<typeof TextSchema>

export const ImageSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('image'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
      }),
    ),
  ),
})

export type Image = v.InferOutput<typeof ImageSchema>

export const VideoSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('video'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        id: v.string(),
        type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
        height: v.union([v.string(), v.number()]),
        aspectRatio: v.string(),
        maxWidth: v.string(),
        queryParamsStr: v.string(),
        areControlsDisplayed: v.boolean(),
        isAutoplayEnabled: v.boolean(),
      }),
    ),
  ),
})

export type Video = v.InferOutput<typeof VideoSchema>

export const EmbedSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('embed'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        height: v.union([v.string(), v.number()]),
        waitForEvent: v.partial(
          v.object({ isEnabled: v.boolean(), name: v.string(), saveDataInVariableId: v.string() }),
        ),
      }),
    ),
  ),
})

export type Embed = v.InferOutput<typeof EmbedSchema>

export const AudioSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('audio'),
  content: v.optional(v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() }))),
})

export type Audio = v.InferOutput<typeof AudioSchema>

export const TextInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('text input'),
  options: v.optional(
    v.partial(
      v.object({
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        variableId: v.string(),
        isLong: v.boolean(),
        inputMode: v.picklist(['text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']),
        audioClip: v.partial(
          v.object({
            isEnabled: v.boolean(),
            saveVariableId: v.string(),
            visibility: v.picklist(['Auto', 'Public', 'Private']),
          }),
        ),
        attachments: v.partial(
          v.object({
            isEnabled: v.boolean(),
            saveVariableId: v.string(),
            visibility: v.picklist(['Auto', 'Public', 'Private']),
          }),
        ),
      }),
    ),
  ),
})

export type TextInput = v.InferOutput<typeof TextInputSchema>

export const EmailInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('email input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type EmailInput = v.InferOutput<typeof EmailInputSchema>

export const NumberInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('number input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        min: v.union([v.string(), v.number()]),
        max: v.union([v.string(), v.number()]),
        step: v.union([v.string(), v.number()]),
        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
        currency: v.string(),
        unit: v.picklist([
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
        ]),
      }),
    ),
  ),
})

export type NumberInput = v.InferOutput<typeof NumberInputSchema>

export const UrlInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('url input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type UrlInput = v.InferOutput<typeof UrlInputSchema>

export const PhoneNumberInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('phone number input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
        defaultCountryCode: v.string(),
      }),
    ),
  ),
})

export type PhoneNumberInput = v.InferOutput<typeof PhoneNumberInputSchema>

export const DateInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('date input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(
          v.object({
            button: v.string(),
            from: v.string(),
            to: v.string(),
            separator: v.pipe(
              v.string(),
              v.description(
                "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
              ),
            ),
          }),
        ),
        hasTime: v.boolean(),
        isRange: v.boolean(),
        format: v.pipe(
          v.string(),
          v.description('Format of the string is based on Unicode Technical Standard #35'),
        ),
        min: v.string(),
        max: v.string(),
      }),
    ),
  ),
})

export type DateInput = v.InferOutput<typeof DateInputSchema>

export const TimeInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('time input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ button: v.string() })),
        format: v.pipe(
          v.string(),
          v.description('Format of the string is based on Unicode Technical Standard #35'),
        ),
      }),
    ),
  ),
})

export type TimeInput = v.InferOutput<typeof TimeInputSchema>

export const PaymentInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('payment input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        provider: v.literal('Stripe'),
        labels: v.partial(v.object({ button: v.string(), success: v.string() })),
        additionalInformation: v.partial(
          v.object({
            description: v.string(),
            name: v.string(),
            email: v.string(),
            phoneNumber: v.string(),
            address: v.partial(
              v.object({
                country: v.string(),
                line1: v.string(),
                line2: v.string(),
                state: v.string(),
                city: v.string(),
                postalCode: v.string(),
              }),
            ),
          }),
        ),
        credentialsId: v.string(),
        currency: v.string(),
        amount: v.string(),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type PaymentInput = v.InferOutput<typeof PaymentInputSchema>

export const RatingInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('rating input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
        length: v.number(),
        startsAt: v.union([v.string(), v.number()]),
        labels: v.partial(v.object({ left: v.string(), right: v.string(), button: v.string() })),
        customIcon: v.partial(v.object({ isEnabled: v.boolean(), svg: v.string() })),
        isOneClickSubmitEnabled: v.boolean(),
      }),
    ),
  ),
})

export type RatingInput = v.InferOutput<typeof RatingInputSchema>

export const CardsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('cards'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      options: v.optional(
        v.partial(
          v.object({
            displayCondition: v.partial(
              v.object({
                isEnabled: v.boolean(),
                condition: v.partial(
                  v.object({
                    logicalOperator: v.picklist(['OR', 'AND']),
                    comparisons: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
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
                ),
              }),
            ),
            internalValue: v.union([v.string(), v.null()]),
          }),
        ),
      ),
      imageUrl: v.optional(v.union([v.string(), v.null()])),
      title: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.string(), v.null()])),
      paths: v.optional(
        v.array(
          v.object({
            id: v.string(),
            text: v.optional(v.string()),
            outgoingEdgeId: v.optional(v.string()),
          }),
        ),
      ),
    }),
  ),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        saveResponseMapping: v.array(
          v.partial(
            v.object({
              field: v.picklist(['Image URL', 'Title', 'Description', 'Button', 'Internal Value']),
              variableId: v.string(),
            }),
          ),
        ),
      }),
    ),
  ),
})

export type Cards = v.InferOutput<typeof CardsSchema>

export const ChoiceInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('choice input'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      content: v.optional(v.string()),
      value: v.optional(v.string()),
      displayCondition: v.optional(
        v.partial(
          v.object({
            isEnabled: v.boolean(),
            condition: v.partial(
              v.object({
                logicalOperator: v.picklist(['OR', 'AND']),
                comparisons: v.array(
                  v.object({
                    id: v.string(),
                    variableId: v.optional(v.string()),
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
            ),
          }),
        ),
      ),
    }),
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
})

export type ChoiceInput = v.InferOutput<typeof ChoiceInputSchema>

export const FileInputSchema = v.object({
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
            placeholder: v.string(),
            button: v.string(),
            clear: v.string(),
            skip: v.string(),
            success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
          }),
        ),
        allowedFileTypes: v.partial(
          v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
        ),
        capture: v.picklist(['environment', 'user']),
        visibility: v.picklist(['Auto', 'Public', 'Private']),
      }),
    ),
  ),
})

export type FileInput = v.InferOutput<typeof FileInputSchema>

export const PictureChoiceInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('picture choice input'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      pictureSrc: v.optional(v.string()),
      title: v.optional(v.string()),
      description: v.optional(v.string()),
      value: v.optional(v.string()),
      displayCondition: v.optional(
        v.partial(
          v.object({
            isEnabled: v.boolean(),
            condition: v.partial(
              v.object({
                logicalOperator: v.picklist(['OR', 'AND']),
                comparisons: v.array(
                  v.object({
                    id: v.string(),
                    variableId: v.optional(v.string()),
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
            ),
          }),
        ),
      ),
    }),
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
            isEnabled: v.boolean(),
            titlesVariableId: v.string(),
            descriptionsVariableId: v.string(),
            pictureSrcsVariableId: v.string(),
          }),
        ),
      }),
    ),
  ),
})

export type PictureChoiceInput = v.InferOutput<typeof PictureChoiceInputSchema>

export const CodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Code'),
  options: v.optional(
    v.partial(
      v.object({
        name: v.string(),
        content: v.string(),
        isExecutedOnClient: v.boolean(),
        shouldExecuteInParentContext: v.boolean(),
      }),
    ),
  ),
})

export type Code = v.InferOutput<typeof CodeSchema>

export const RedirectSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Redirect'),
  options: v.optional(v.partial(v.object({ url: v.string(), isNewTab: v.boolean() }))),
})

export type Redirect = v.InferOutput<typeof RedirectSchema>

export const CustomSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  expressionToEvaluate: v.optional(v.string()),
  isCode: v.optional(v.boolean()),
  expressionDescription: v.optional(v.string()),
  saveErrorInVariableId: v.optional(v.string()),
  type: v.literal('Custom'),
})

export type Custom = v.InferOutput<typeof CustomSchema>

export const NowSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type Now = v.InferOutput<typeof NowSchema>

export const TodaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type Today = v.InferOutput<typeof TodaySchema>

export const MapItemWithSameIndexSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.literal('Map item with same index'),
  mapListItemParams: v.optional(
    v.partial(
      v.object({
        baseItemVariableId: v.string(),
        baseListVariableId: v.string(),
        targetListVariableId: v.string(),
      }),
    ),
  ),
})

export type MapItemWithSameIndex = v.InferOutput<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.literal('Append value(s)'),
  item: v.optional(v.string()),
})

export type AppendValues = v.InferOutput<typeof AppendValuesSchema>

export const PopSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Pop', 'Shift']),
  saveItemInVariableId: v.optional(v.string()),
})

export type Pop = v.InferOutput<typeof PopSchema>

export const SetVariableSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Set variable'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          variableId: v.string(),
          isExecutedOnClient: v.boolean(),
          expressionToEvaluate: v.string(),
          isCode: v.boolean(),
          expressionDescription: v.string(),
          saveErrorInVariableId: v.string(),
          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CustomSchema,
      NowSchema,
      TodaySchema,
      MapItemWithSameIndexSchema,
      AppendValuesSchema,
      PopSchema,
    ]),
  ),
})

export type SetVariable = v.InferOutput<typeof SetVariableSchema>

export const TypebotLinkSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Typebot link'),
  options: v.optional(
    v.partial(v.object({ typebotId: v.string(), groupId: v.string(), mergeResults: v.boolean() })),
  ),
})

export type TypebotLink = v.InferOutput<typeof TypebotLinkSchema>

export const WaitSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Wait'),
  options: v.optional(
    v.partial(v.object({ secondsToWaitFor: v.string(), shouldPause: v.boolean() })),
  ),
})

export type Wait = v.InferOutput<typeof WaitSchema>

export const JumpSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Jump'),
  options: v.optional(v.partial(v.object({ groupId: v.string(), blockId: v.string() }))),
})

export type Jump = v.InferOutput<typeof JumpSchema>

export const ReturnSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Return'),
})

export type Return = v.InferOutput<typeof ReturnSchema>

export const ConditionSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Condition'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      content: v.optional(
        v.partial(
          v.object({
            logicalOperator: v.picklist(['OR', 'AND']),
            comparisons: v.array(
              v.object({
                id: v.string(),
                variableId: v.optional(v.string()),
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
        ),
      ),
    }),
  ),
  options: v.optional(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
})

export type Condition = v.InferOutput<typeof ConditionSchema>

export const AbTestSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('AB test'),
  items: v.tuple([
    v.object({ id: v.string(), outgoingEdgeId: v.optional(v.string()), path: v.literal('a') }),
    v.object({ id: v.string(), outgoingEdgeId: v.optional(v.string()), path: v.literal('b') }),
  ]),
  options: v.optional(
    v.partial(v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) })),
  ),
})

export type AbTest = v.InferOutput<typeof AbTestSchema>

export const WebhookSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('webhook'),
  options: v.optional(
    v.partial(
      v.object({
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
      }),
    ),
  ),
})

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ChatwootSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Chatwoot'),
  options: v.optional(
    v.partial(
      v.object({
        task: v.picklist(['Show widget', 'Close widget']),
        baseUrl: v.string(),
        websiteToken: v.string(),
        user: v.partial(
          v.object({
            id: v.string(),
            email: v.string(),
            name: v.string(),
            avatarUrl: v.string(),
            phoneNumber: v.string(),
          }),
        ),
      }),
    ),
  ),
})

export type Chatwoot = v.InferOutput<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Google Analytics'),
  options: v.optional(
    v.partial(
      v.object({
        trackingId: v.string(),
        category: v.string(),
        action: v.string(),
        label: v.string(),
        value: v.union([v.string(), v.number()]),
        sendTo: v.string(),
      }),
    ),
  ),
})

export type GoogleAnalytics = v.InferOutput<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = v.object({
  task: v.literal('Create chat completion'),
  model: v.optional(v.string()),
  messages: v.optional(
    v.array(
      v.union([
        v.object({
          id: v.string(),
          role: v.optional(v.picklist(['system', 'user', 'assistant'])),
          content: v.optional(v.string()),
          name: v.optional(v.string()),
        }),
        v.object({
          id: v.string(),
          role: v.literal('Messages sequence ✨'),
          content: v.optional(
            v.partial(
              v.object({
                assistantMessagesVariableId: v.string(),
                userMessagesVariableId: v.string(),
              }),
            ),
          ),
        }),
        v.object({
          id: v.string(),
          role: v.literal('Dialogue'),
          dialogueVariableId: v.optional(v.string()),
          startsBy: v.optional(v.picklist(['user', 'assistant'])),
        }),
      ]),
    ),
  ),
  advancedSettings: v.optional(
    v.partial(v.object({ temperature: v.union([v.string(), v.number()]) })),
  ),
  responseMapping: v.optional(
    v.array(
      v.object({
        id: v.string(),
        valueToExtract: v.picklist([
          'Message content',
          'Total tokens',
          'Prompt tokens',
          'Completion tokens',
        ]),
        variableId: v.optional(v.string()),
      }),
    ),
  ),
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
})

export type CreateChatCompletion = v.InferOutput<typeof CreateChatCompletionSchema>

export const CreateImageSchema = v.object({
  task: v.literal('Create image'),
  prompt: v.optional(v.string()),
  advancedOptions: v.partial(v.object({ size: v.picklist(['256x256', '512x512', '1024x1024']) })),
  responseMapping: v.array(
    v.object({
      id: v.string(),
      valueToExtract: v.literal('Image URL'),
      variableId: v.optional(v.string()),
    }),
  ),
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
})

export type CreateImage = v.InferOutput<typeof CreateImageSchema>

export const CreateSpeechSchema = v.object({
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  task: v.literal('Create speech'),
  model: v.optional(v.string()),
  input: v.optional(v.string()),
  voice: v.optional(v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])),
  saveUrlInVariableId: v.optional(v.string()),
})

export type CreateSpeech = v.InferOutput<typeof CreateSpeechSchema>

export const OpenaiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('OpenAI'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          task: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
          credentialsId: v.string(),
          baseUrl: v.string(),
          apiVersion: v.string(),
        }),
      ),
      CreateChatCompletionSchema,
      CreateImageSchema,
      CreateSpeechSchema,
    ]),
  ),
})

export type Openai = v.InferOutput<typeof OpenaiSchema>

export const EmailSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Email'),
  options: v.optional(
    v.partial(
      v.object({
        credentialsId: v.string(),
        isCustomBody: v.boolean(),
        isBodyCode: v.boolean(),
        recipients: v.array(v.string()),
        subject: v.string(),
        body: v.string(),
        replyTo: v.string(),
        cc: v.array(v.string()),
        bcc: v.array(v.string()),
        attachmentsVariableId: v.string(),
      }),
    ),
  ),
})

export type Email = v.InferOutput<typeof EmailSchema>

export const LeadSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Lead = v.InferOutput<typeof LeadSchema>

export const PixelSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Pixel'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          pixelId: v.string(),
          isInitSkip: v.boolean(),
          params: v.array(
            v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) }),
          ),
          eventType: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      LeadSchema,
      v.object({
        pixelId: v.optional(v.string()),
        isInitSkip: v.optional(v.boolean()),
        params: v.optional(
          v.array(
            v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) }),
          ),
        ),
        eventType: v.literal('Custom'),
        name: v.optional(v.string()),
      }),
    ]),
  ),
})

export type Pixel = v.InferOutput<typeof PixelSchema>

export const GetDataFromSheetSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Get data from sheet'),
  filter: v.optional(
    v.partial(
      v.object({
        comparisons: v.array(
          v.object({
            id: v.string(),
            column: v.optional(v.string()),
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
        logicalOperator: v.picklist(['OR', 'AND']),
      }),
    ),
  ),
  cellsToExtract: v.optional(
    v.array(
      v.object({
        column: v.optional(v.string()),
        id: v.string(),
        variableId: v.optional(v.string()),
      }),
    ),
  ),
  totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
})

export type GetDataFromSheet = v.InferOutput<typeof GetDataFromSheetSchema>

export const InsertARowSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Insert a row'),
  cellsToInsert: v.optional(
    v.array(
      v.object({ column: v.optional(v.string()), value: v.optional(v.string()), id: v.string() }),
    ),
  ),
})

export type InsertARow = v.InferOutput<typeof InsertARowSchema>

export const UpdateARowSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Update a row'),
  cellsToUpsert: v.optional(
    v.array(
      v.object({ column: v.optional(v.string()), value: v.optional(v.string()), id: v.string() }),
    ),
  ),
  filter: v.optional(
    v.partial(
      v.object({
        comparisons: v.array(
          v.object({
            id: v.string(),
            column: v.optional(v.string()),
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
        logicalOperator: v.picklist(['OR', 'AND']),
      }),
    ),
  ),
})

export type UpdateARow = v.InferOutput<typeof UpdateARowSchema>

export const GoogleSheetsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Google Sheets'),
  options: v.optional(
    v.union([
      GetDataFromSheetSchema,
      InsertARowSchema,
      UpdateARowSchema,
      v.partial(
        v.object({
          credentialsId: v.string(),
          sheetId: v.string(),
          spreadsheetId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
    ]),
  ),
})

export type GoogleSheets = v.InferOutput<typeof GoogleSheetsSchema>

export const MakeComSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Make.com'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type MakeCom = v.InferOutput<typeof MakeComSchema>

export const PabblySchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Pabbly'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type Pabbly = v.InferOutput<typeof PabblySchema>

export const ZapierSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Zapier'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type Zapier = v.InferOutput<typeof ZapierSchema>

export const AskAssistantSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Ask Assistant'),
  assistantId: v.optional(v.string()),
  threadVariableId: v.optional(v.string()),
  message: v.optional(v.string()),
  functions: v.optional(v.array(v.partial(v.object({ name: v.string(), code: v.string() })))),
  additionalInstructions: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Thread ID']), variableId: v.string() })),
    ),
  ),
  threadId: v.optional(v.string()),
})

export type AskAssistant = v.InferOutput<typeof AskAssistantSchema>

export const AskModelSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Ask Model'),
  model: v.optional(v.string()),
  message: v.optional(v.string()),
  instructions: v.optional(v.string()),
  responseIdVariableId: v.optional(v.string()),
  fileSearchVectorStoreIds: v.optional(v.array(v.string())),
  fileSearchMaxNumResults: v.optional(v.union([v.string(), v.number()])),
  fileSearchScoreThreshold: v.optional(v.union([v.string(), v.number()])),
  webSearchEnabled: v.optional(v.boolean()),
  codeInterpreterEnabled: v.optional(v.boolean()),
  functions: v.optional(
    v.array(
      v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          parameters: v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
            ]),
          ),
          code: v.string(),
        }),
      ),
    ),
  ),
  temperature: v.optional(v.union([v.string(), v.number()])),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Response ID']), variableId: v.string() })),
    ),
  ),
})

export type AskModel = v.InferOutput<typeof AskModelSchema>

export const GenerateVariablesSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Generate variables'),
  model: v.optional(v.string()),
  prompt: v.optional(v.string()),
  variablesToExtract: v.optional(
    v.array(
      v.union([
        v.partial(
          v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
        ),
        v.object({
          type: v.literal('string'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('number'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('boolean'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('array'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('enum'),
          values: v.optional(v.array(v.string())),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
      ]),
    ),
  ),
})

export type GenerateVariables = v.InferOutput<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Create transcription'),
  url: v.optional(v.string()),
  model: v.optional(v.string()),
  prompt: v.optional(v.string()),
  transcriptionVariableId: v.optional(v.string()),
})

export type CreateTranscription = v.InferOutput<typeof CreateTranscriptionSchema>

export const BookEventSchema = v.object({
  baseUrl: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Book event'),
  link: v.optional(v.string()),
  layout: v.optional(v.picklist(['Month', 'Weekly', 'Columns'])),
  name: v.optional(v.string()),
  email: v.optional(v.string()),
  additionalNotes: v.optional(v.string()),
  phone: v.optional(v.string()),
  anyPrefilledInformations: v.optional(
    v.array(v.partial(v.object({ questionId: v.string(), value: v.string() }))),
  ),
  saveBookedDateInVariableId: v.optional(v.string()),
})

export type BookEvent = v.InferOutput<typeof BookEventSchema>

export const CalComSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('cal-com'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          baseUrl: v.string(),
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      BookEventSchema,
    ]),
  ),
})

export type CalCom = v.InferOutput<typeof CalComSchema>

export const SendMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Message'),
  botId: v.optional(v.string()),
  threadId: v.optional(v.string()),
  message: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Thread ID']), variableId: v.string() })),
    ),
  ),
})

export type SendMessage = v.InferOutput<typeof SendMessageSchema>

export const ChatNodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('chat-node'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SendMessageSchema,
    ]),
  ),
})

export type ChatNode = v.InferOutput<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Generate a QR Code'),
  data: v.optional(v.string()),
  saveUrlInVariableId: v.optional(v.string()),
})

export type GenerateAQrCode = v.InferOutput<typeof GenerateAQrCodeSchema>

export const QrCodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('qr-code'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      GenerateAQrCodeSchema,
    ]),
  ),
})

export type QrCode = v.InferOutput<typeof QrCodeSchema>

export const CreateChatMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Create Chat Message'),
  query: v.optional(v.string()),
  conversationVariableId: v.optional(v.string()),
  user: v.optional(v.string()),
  inputs: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({
          item: v.picklist([
            'Answer',
            'Total Tokens',
            'Message content',
            'Total tokens',
            'Prompt tokens',
            'Completion tokens',
          ]),
          variableId: v.string(),
        }),
      ),
    ),
  ),
})

export type CreateChatMessage = v.InferOutput<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Query Knowledge Base'),
  datasetId: v.optional(v.string()),
  query: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Retrieved chunks'), variableId: v.string() }))),
  ),
})

export type QueryKnowledgeBase = v.InferOutput<typeof QueryKnowledgeBaseSchema>

export const DifyAiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('dify-ai'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CreateChatMessageSchema,
      QueryKnowledgeBaseSchema,
    ]),
  ),
})

export type DifyAi = v.InferOutput<typeof DifyAiSchema>

export const MistralSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('mistral'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Generate variables'),
        model: v.optional(v.string()),
        prompt: v.optional(v.string()),
        variablesToExtract: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('array'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export type Mistral = v.InferOutput<typeof MistralSchema>

export const ConvertTextToSpeechSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Convert text to speech'),
  text: v.optional(v.string()),
  voiceId: v.optional(v.string()),
  modelId: v.optional(v.string()),
  saveUrlInVariableId: v.optional(v.string()),
})

export type ConvertTextToSpeech = v.InferOutput<typeof ConvertTextToSpeechSchema>

export const ElevenlabsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('elevenlabs'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      ConvertTextToSpeechSchema,
    ]),
  ),
})

export type Elevenlabs = v.InferOutput<typeof ElevenlabsSchema>

export const AnthropicSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('anthropic'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create Chat Message'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        systemMessage: v.optional(v.string()),
        temperature: v.optional(v.union([v.string(), v.number()])),
        maxTokens: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(v.object({ item: v.literal('Message content'), variableId: v.string() })),
          ),
        ),
      }),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Generate variables'),
        model: v.optional(v.string()),
        prompt: v.optional(v.string()),
        variablesToExtract: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('array'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export type Anthropic = v.InferOutput<typeof AnthropicSchema>

export const TogetherAiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('together-ai'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type TogetherAi = v.InferOutput<typeof TogetherAiSchema>

export const OpenRouterSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('open-router'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type OpenRouter = v.InferOutput<typeof OpenRouterSchema>

export const SearchRecordsSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Search Records'),
  tableId: v.optional(v.string()),
  viewId: v.optional(v.string()),
  returnType: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
  filter: v.optional(
    v.object({
      comparisons: v.array(
        v.partial(
          v.object({
            input: v.string(),
            operator: v.picklist([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ]),
            value: v.string(),
          }),
        ),
      ),
      joiner: v.optional(v.picklist(['AND', 'OR'])),
    }),
  ),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ fieldName: v.string(), variableId: v.string() }))),
  ),
})

export type SearchRecords = v.InferOutput<typeof SearchRecordsSchema>

export const CreateRecordSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Create Record'),
  tableId: v.optional(v.string()),
  fields: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type CreateRecord = v.InferOutput<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Update Existing Record'),
  tableId: v.optional(v.string()),
  viewId: v.optional(v.string()),
  filter: v.optional(
    v.object({
      comparisons: v.array(
        v.partial(
          v.object({
            input: v.string(),
            operator: v.picklist([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ]),
            value: v.string(),
          }),
        ),
      ),
      joiner: v.optional(v.picklist(['AND', 'OR'])),
    }),
  ),
  updates: v.optional(v.array(v.partial(v.object({ fieldName: v.string(), value: v.string() })))),
})

export type UpdateExistingRecord = v.InferOutput<typeof UpdateExistingRecordSchema>

export const NocodbSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('nocodb'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SearchRecordsSchema,
      CreateRecordSchema,
      UpdateExistingRecordSchema,
    ]),
  ),
})

export type Nocodb = v.InferOutput<typeof NocodbSchema>

export const AliasSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Alias'),
  userId: v.optional(v.string()),
  previousId: v.optional(v.string()),
})

export type Alias = v.InferOutput<typeof AliasSchema>

export const IdentifyUserSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Identify User'),
  userId: v.optional(v.string()),
  email: v.optional(v.string()),
  traits: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type IdentifyUser = v.InferOutput<typeof IdentifyUserSchema>

export const PageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Page'),
  userId: v.optional(v.string()),
  name: v.optional(v.string()),
  category: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type Page = v.InferOutput<typeof PageSchema>

export const TrackSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Track'),
  eventName: v.optional(v.string()),
  userId: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type Track = v.InferOutput<typeof TrackSchema>

export const SegmentSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('segment'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      AliasSchema,
      IdentifyUserSchema,
      PageSchema,
      TrackSchema,
    ]),
  ),
})

export type Segment = v.InferOutput<typeof SegmentSchema>

export const GroqSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('groq'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type Groq = v.InferOutput<typeof GroqSchema>

export const OpenWebWidgetSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Open Web Widget'),
  userId: v.optional(v.string()),
  name: v.optional(v.string()),
  email: v.optional(v.string()),
  webWidgetKey: v.optional(v.string()),
})

export type OpenWebWidget = v.InferOutput<typeof OpenWebWidgetSchema>

export const ZendeskSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('zendesk'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      OpenWebWidgetSchema,
    ]),
  ),
})

export type Zendesk = v.InferOutput<typeof ZendeskSchema>

export const CaptureSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Capture'),
  isAnonymous: v.optional(v.boolean()),
  distinctId: v.optional(v.string()),
  event: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
  personProperties: v.optional(
    v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
  ),
  groups: v.optional(v.array(v.partial(v.object({ type: v.string(), key: v.string() })))),
})

export type Capture = v.InferOutput<typeof CaptureSchema>

export const IdentifyGroupSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Identify Group'),
  distinctId: v.optional(v.string()),
  groupType: v.optional(v.string()),
  groupKey: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type IdentifyGroup = v.InferOutput<typeof IdentifyGroupSchema>

export const PosthogSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('posthog'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CaptureSchema,
      IdentifyGroupSchema,
    ]),
  ),
})

export type Posthog = v.InferOutput<typeof PosthogSchema>

export const PerplexitySchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('perplexity'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type Perplexity = v.InferOutput<typeof PerplexitySchema>

export const DeepseekSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('deepseek'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type Deepseek = v.InferOutput<typeof DeepseekSchema>

export const EmployeeIdSchema = v.object({
  type: v.literal('Employee ID'),
  employeeId: v.optional(v.string()),
})

export type EmployeeId = v.InferOutput<typeof EmployeeIdSchema>

export const GetUsersSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Get Users'),
  filter: v.optional(
    v.union([
      v.partial(
        v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
      ),
      v.object({ type: v.literal('User ID'), userId: v.optional(v.string()) }),
      EmployeeIdSchema,
    ]),
  ),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({
          item: v.picklist([
            'Emails',
            'Company Names',
            'First Names',
            'Second Names',
            'Display Names',
            'Initials',
            'Job Titles',
            'Profile Photo IDs',
            'Timezones',
            'Manager IDs',
            'Department Names',
            'Account Statuses',
            'User IDs',
            'Employee IDs',
          ]),
          variableId: v.string(),
        }),
      ),
    ),
  ),
})

export type GetUsers = v.InferOutput<typeof GetUsersSchema>

export const SendFeedEventSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Feed Event'),
  categoryId: v.optional(v.string()),
  ribbonColor: v.optional(v.string()),
  sections: v.optional(
    v.array(
      v.union([
        v.partial(
          v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
        ),
        v.object({
          type: v.literal('Header'),
          title: v.optional(v.string()),
          iconUrl: v.optional(v.string()),
        }),
        v.object({ type: v.literal('Text'), value: v.optional(v.string()) }),
        v.object({
          type: v.literal('Labelled Text'),
          label: v.optional(v.string()),
          value: v.optional(v.string()),
          iconUrl: v.optional(v.string()),
        }),
        v.object({
          type: v.literal('Image'),
          imageUrl: v.optional(v.string()),
          fitImage: v.optional(v.boolean()),
          width: v.optional(v.union([v.string(), v.number()])),
          height: v.optional(v.union([v.string(), v.number()])),
        }),
        v.object({ type: v.literal('Image gallery'), imageUrls: v.optional(v.array(v.string())) }),
        v.object({ type: v.literal('YouTube'), link: v.optional(v.string()) }),
        v.object({
          type: v.literal('Link'),
          url: v.optional(v.string()),
          title: v.optional(v.string()),
          description: v.optional(v.string()),
          imageUrl: v.optional(v.string()),
          imagePlacement: v.optional(v.picklist(['left', 'right', 'top'])),
        }),
        v.object({
          type: v.literal('Buttons'),
          buttons: v.optional(
            v.array(
              v.object({
                clientAction: v.union([
                  v.partial(
                    v.object({
                      type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({ type: v.literal('Open Link'), url: v.optional(v.string()) }),
                  v.object({ type: v.literal('Open Webview'), url: v.optional(v.string()) }),
                ]),
                label: v.optional(v.string()),
                iconUrl: v.optional(v.string()),
              }),
            ),
          ),
        }),
        v.object({ type: v.literal('Attachment'), url: v.optional(v.string()) }),
        v.object({
          type: v.literal('Event'),
          title: v.optional(v.string()),
          description: v.optional(v.string()),
          start: v.optional(v.string()),
          end: v.optional(v.string()),
          allDay: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('Horizontal Bar Chart'),
          total: v.optional(v.union([v.string(), v.number()])),
          data: v.optional(
            v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  value: v.union([v.string(), v.number()]),
                  label: v.string(),
                }),
              ),
            ),
          ),
        }),
      ]),
    ),
  ),
  allowComments: v.optional(v.boolean()),
  allowReactions: v.optional(v.boolean()),
  userIds: v.optional(v.array(v.string())),
  groupIds: v.optional(v.array(v.string())),
  pushNotification: v.optional(v.partial(v.object({ title: v.string(), text: v.string() }))),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Event ID'), variableId: v.string() }))),
  ),
})

export type SendFeedEvent = v.InferOutput<typeof SendFeedEventSchema>

export const SendChatMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Chat Message'),
  userIds: v.optional(v.string()),
  message: v.optional(v.string()),
  unfurlLinks: v.optional(v.boolean()),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({ item: v.picklist(['Sent count', 'Failed user IDs']), variableId: v.string() }),
      ),
    ),
  ),
})

export type SendChatMessage = v.InferOutput<typeof SendChatMessageSchema>

export const BlinkSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('blink'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      GetUsersSchema,
      SendFeedEventSchema,
      SendChatMessageSchema,
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Redirect'),
        url: v.optional(v.string()),
      }),
    ]),
  ),
})

export type Blink = v.InferOutput<typeof BlinkSchema>

export const SendEmailSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send email'),
  to: v.optional(v.string()),
  subject: v.optional(v.string()),
  body: v.optional(v.string()),
  attachments: v.optional(v.string()),
  label: v.optional(v.string()),
  from: v.optional(v.string()),
  threadId: v.optional(v.string()),
  replyTo: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Thread ID'), variableId: v.string() }))),
  ),
})

export type SendEmail = v.InferOutput<typeof SendEmailSchema>

export const GmailSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('gmail'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SendEmailSchema,
    ]),
  ),
})

export type Gmail = v.InferOutput<typeof GmailSchema>

export const GoogleSchema = v.object({ type: v.literal('Google'), family: v.optional(v.string()) })

export type Google = v.InferOutput<typeof GoogleSchema>

export const V6Schema = v.object({
  version: v.picklist(['6', '6.1']),
  id: v.string(),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
  selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: v.union([v.string(), v.null()]),
  folderId: v.union([v.string(), v.null()]),
  publicId: v.union([v.string(), v.null()]),
  customDomain: v.union([v.string(), v.null()]),
  workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
  resultsTablePreferences: v.union([
    v.object({
      columnsOrder: v.array(v.string()),
      columnsVisibility: v.record(v.string(), v.boolean()),
      columnsWidth: v.record(v.string(), v.number()),
    }),
    v.null(),
  ]),
  isArchived: v.boolean(),
  isClosed: v.boolean(),
  whatsAppCredentialsId: v.union([v.string(), v.null()]),
  riskLevel: v.union([v.number(), v.null()]),
  spaceId: v.union([v.string(), v.null()]),
})

export type V6 = v.InferOutput<typeof V6Schema>

export const V61Schema = v.object({
  version: v.picklist(['6', '6.1']),
  id: v.string(),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
  selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: v.union([v.string(), v.null()]),
  folderId: v.union([v.string(), v.null()]),
  publicId: v.union([v.string(), v.null()]),
  customDomain: v.union([v.string(), v.null()]),
  workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
  resultsTablePreferences: v.union([
    v.object({
      columnsOrder: v.array(v.string()),
      columnsVisibility: v.record(v.string(), v.boolean()),
      columnsWidth: v.record(v.string(), v.number()),
    }),
    v.null(),
  ]),
  isArchived: v.boolean(),
  isClosed: v.boolean(),
  whatsAppCredentialsId: v.union([v.string(), v.null()]),
  riskLevel: v.union([v.number(), v.null()]),
  spaceId: v.union([v.string(), v.null()]),
})

export type V61 = v.InferOutput<typeof V61Schema>

export const YesterdaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type Yesterday = v.InferOutput<typeof YesterdaySchema>

export const TomorrowSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type Tomorrow = v.InferOutput<typeof TomorrowSchema>

export const MomentOfTheDaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type MomentOfTheDay = v.InferOutput<typeof MomentOfTheDaySchema>

export const EmptySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnvironmentNameSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const UserIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type UserId = v.InferOutput<typeof UserIdSchema>

export const ResultIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ResultId = v.InferOutput<typeof ResultIdSchema>

export const RandomIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type RandomId = v.InferOutput<typeof RandomIdSchema>

export const PhoneNumberSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ContactNameSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const TranscriptSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type Transcript = v.InferOutput<typeof TranscriptSchema>

export const ReferralClickIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ReferralClickId = v.InferOutput<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ReferralSourceId = v.InferOutput<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const ShiftSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Pop', 'Shift']),
  saveItemInVariableId: v.optional(v.string()),
})

export type Shift = v.InferOutput<typeof ShiftSchema>

export const ContactSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Contact = v.InferOutput<typeof ContactSchema>

export const CompleteregistrationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Completeregistration = v.InferOutput<typeof CompleteregistrationSchema>

export const ScheduleSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const SubmitapplicationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Submitapplication = v.InferOutput<typeof SubmitapplicationSchema>

export const ViewcontentSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Viewcontent = v.InferOutput<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Addpaymentinfo = v.InferOutput<typeof AddpaymentinfoSchema>

export const AddtocartSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Addtocart = v.InferOutput<typeof AddtocartSchema>

export const AddtowishlistSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Addtowishlist = v.InferOutput<typeof AddtowishlistSchema>

export const CustomizeproductSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Customizeproduct = v.InferOutput<typeof CustomizeproductSchema>

export const DonateSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Donate = v.InferOutput<typeof DonateSchema>

export const FindlocationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Findlocation = v.InferOutput<typeof FindlocationSchema>

export const InitiatecheckoutSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Initiatecheckout = v.InferOutput<typeof InitiatecheckoutSchema>

export const PurchaseSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Purchase = v.InferOutput<typeof PurchaseSchema>

export const SearchSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Search = v.InferOutput<typeof SearchSchema>

export const StarttrialSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Starttrial = v.InferOutput<typeof StarttrialSchema>

export const SubscribeSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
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
  ]),
})

export type Subscribe = v.InferOutput<typeof SubscribeSchema>

export const V3Schema = v.object({
  version: v.picklist(['3', '4', '5']),
  id: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
  selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: v.union([v.string(), v.null()]),
  folderId: v.union([v.string(), v.null()]),
  publicId: v.union([v.string(), v.null()]),
  customDomain: v.union([v.string(), v.null()]),
  workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
  resultsTablePreferences: v.union([
    v.object({
      columnsOrder: v.array(v.string()),
      columnsVisibility: v.record(v.string(), v.boolean()),
      columnsWidth: v.record(v.string(), v.number()),
    }),
    v.null(),
  ]),
  isArchived: v.boolean(),
  isClosed: v.boolean(),
  whatsAppCredentialsId: v.union([v.string(), v.null()]),
  riskLevel: v.union([v.number(), v.null()]),
  spaceId: v.union([v.string(), v.null()]),
})

export type V3 = v.InferOutput<typeof V3Schema>

export const V4Schema = v.object({
  version: v.picklist(['3', '4', '5']),
  id: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
  selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: v.union([v.string(), v.null()]),
  folderId: v.union([v.string(), v.null()]),
  publicId: v.union([v.string(), v.null()]),
  customDomain: v.union([v.string(), v.null()]),
  workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
  resultsTablePreferences: v.union([
    v.object({
      columnsOrder: v.array(v.string()),
      columnsVisibility: v.record(v.string(), v.boolean()),
      columnsWidth: v.record(v.string(), v.number()),
    }),
    v.null(),
  ]),
  isArchived: v.boolean(),
  isClosed: v.boolean(),
  whatsAppCredentialsId: v.union([v.string(), v.null()]),
  riskLevel: v.union([v.number(), v.null()]),
  spaceId: v.union([v.string(), v.null()]),
})

export type V4 = v.InferOutput<typeof V4Schema>

export const V5Schema = v.object({
  version: v.picklist(['3', '4', '5']),
  id: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
  selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: v.union([v.string(), v.null()]),
  folderId: v.union([v.string(), v.null()]),
  publicId: v.union([v.string(), v.null()]),
  customDomain: v.union([v.string(), v.null()]),
  workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
  resultsTablePreferences: v.union([
    v.object({
      columnsOrder: v.array(v.string()),
      columnsVisibility: v.record(v.string(), v.boolean()),
      columnsWidth: v.record(v.string(), v.number()),
    }),
    v.null(),
  ]),
  isArchived: v.boolean(),
  isClosed: v.boolean(),
  whatsAppCredentialsId: v.union([v.string(), v.null()]),
  riskLevel: v.union([v.number(), v.null()]),
  spaceId: v.union([v.string(), v.null()]),
})

export type V5 = v.InferOutput<typeof V5Schema>

export const PublicTypebotV5Schema = v.object({
  id: v.string(),
  version: v.picklist(['3', '4', '5']),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastActivityAt: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  typebotId: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      method: v.optional(
                        v.picklist([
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
  events: v.null(),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
})

export type PublicTypebotV5 = v.InferOutput<typeof PublicTypebotV5Schema>

export const PublicTypebotV6Schema = v.object({
  id: v.string(),
  version: v.picklist(['6', '6.1']),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastActivityAt: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  typebotId: v.string(),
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
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
            v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
})

export type PublicTypebotV6 = v.InferOutput<typeof PublicTypebotV6Schema>

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getV1TypebotsTypebotIdLinkedTypebotsHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  response: v.object({
    typebots: v.array(
      v.union([
        v.object({
          version: v.picklist(['3', '4', '5']),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({ html: v.any(), richText: v.any(), plainText: v.any() }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.any(),
                            id: v.any(),
                            type: v.any(),
                            height: v.any(),
                            aspectRatio: v.any(),
                            maxWidth: v.any(),
                            queryParamsStr: v.any(),
                            areControlsDisplayed: v.any(),
                            isAutoplayEnabled: v.any(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({ url: v.any(), height: v.any(), waitForEvent: v.any() }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            labels: v.any(),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.any(),
                            style: v.any(),
                            currency: v.any(),
                            unit: v.any(),
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            buttonType: v.any(),
                            length: v.any(),
                            startsAt: v.any(),
                            labels: v.any(),
                            customIcon: v.any(),
                            isOneClickSubmitEnabled: v.any(),
                          }),
                        ),
                      ),
                    }),
                    CardsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('choice input'),
                      items: v.array(v.union([v.any(), v.null()])),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            isMultipleChoice: v.any(),
                            buttonLabel: v.any(),
                            dynamicVariableId: v.any(),
                            isSearchable: v.any(),
                            searchInputPlaceholder: v.any(),
                            areInitialSearchButtonsVisible: v.any(),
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
                            variableId: v.any(),
                            isRequired: v.any(),
                            isMultipleAllowed: v.any(),
                            labels: v.any(),
                            allowedFileTypes: v.any(),
                            capture: v.any(),
                            sizeLimit: v.any(),
                            visibility: v.any(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('picture choice input'),
                      items: v.array(v.union([v.any(), v.null()])),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            isMultipleChoice: v.any(),
                            isSearchable: v.any(),
                            buttonLabel: v.any(),
                            searchInputPlaceholder: v.any(),
                            dynamicItems: v.any(),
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
                      items: v.array(v.union([v.any(), v.null()])),
                      options: v.optional(
                        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('AB test'),
                      items: v.tuple([v.union([v.any(), v.null()]), v.union([v.any(), v.null()])]),
                      options: v.optional(v.partial(v.object({ aPercent: v.any() }))),
                    }),
                  ]),
                  v.union([
                    ChatwootSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.any(),
                            category: v.any(),
                            action: v.any(),
                            label: v.any(),
                            value: v.any(),
                            sendTo: v.any(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                    }),
                    EmailSchema,
                    PixelSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Sheets'),
                      options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Make.com'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variablesForTest: v.any(),
                            responseVariableMapping: v.any(),
                            isCustomBody: v.any(),
                            isExecutedOnClient: v.any(),
                            webhook: v.any(),
                            timeout: v.any(),
                            proxyCredentialsId: v.any(),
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
                            variablesForTest: v.any(),
                            responseVariableMapping: v.any(),
                            isCustomBody: v.any(),
                            isExecutedOnClient: v.any(),
                            webhook: v.any(),
                            timeout: v.any(),
                            proxyCredentialsId: v.any(),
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
                            variablesForTest: v.any(),
                            responseVariableMapping: v.any(),
                            isCustomBody: v.any(),
                            isExecutedOnClient: v.any(),
                            webhook: v.any(),
                            timeout: v.any(),
                            proxyCredentialsId: v.any(),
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
                            variablesForTest: v.any(),
                            responseVariableMapping: v.any(),
                            isCustomBody: v.any(),
                            isExecutedOnClient: v.any(),
                            webhook: v.any(),
                            timeout: v.any(),
                            proxyCredentialsId: v.any(),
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
          name: v.string(),
        }),
        v.object({
          version: v.picklist(['6', '6.1']),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({ html: v.any(), richText: v.any(), plainText: v.any() }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.any(),
                            id: v.any(),
                            type: v.any(),
                            height: v.any(),
                            aspectRatio: v.any(),
                            maxWidth: v.any(),
                            queryParamsStr: v.any(),
                            areControlsDisplayed: v.any(),
                            isAutoplayEnabled: v.any(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({ url: v.any(), height: v.any(), waitForEvent: v.any() }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            labels: v.any(),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.any(),
                            style: v.any(),
                            currency: v.any(),
                            unit: v.any(),
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.any(),
                            buttonType: v.any(),
                            length: v.any(),
                            startsAt: v.any(),
                            labels: v.any(),
                            customIcon: v.any(),
                            isOneClickSubmitEnabled: v.any(),
                          }),
                        ),
                      ),
                    }),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.any(),
                            category: v.any(),
                            action: v.any(),
                            label: v.any(),
                            value: v.any(),
                            sendTo: v.any(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                    }),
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
                            variablesForTest: v.any(),
                            responseVariableMapping: v.any(),
                            isCustomBody: v.any(),
                            isExecutedOnClient: v.any(),
                            webhook: v.any(),
                            timeout: v.any(),
                            proxyCredentialsId: v.any(),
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
                        v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('dify-ai'),
                      options: v.optional(v.union([v.any(), v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('mistral'),
                      options: v.optional(v.union([v.any(), v.any(), v.any()])),
                    }),
                    ElevenlabsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('anthropic'),
                      options: v.optional(v.union([v.any(), v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('together-ai'),
                      options: v.optional(v.union([v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('open-router'),
                      options: v.optional(v.union([v.any(), v.any()])),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('groq'),
                      options: v.optional(v.union([v.any(), v.any()])),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('perplexity'),
                      options: v.optional(v.union([v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('deepseek'),
                      options: v.optional(v.union([v.any(), v.any()])),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('blink'),
                      options: v.optional(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    }),
                    GmailSchema,
                  ]),
                ]),
              ),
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
          name: v.string(),
        }),
      ]),
    ),
  }),
})

export const getV1TypebotsTypebotIdAnalyticsInDepthDataHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  query: v.object({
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
  response: v.object({
    totalAnswers: v.array(
      v.object({ blockId: v.string(), itemId: v.optional(v.string()), total: v.number() }),
    ),
    offDefaultPathVisitedEdges: v.array(
      v.object({
        id: v.string(),
        total: v.number(),
        to: v.union([v.object({ groupId: v.string(), blockId: v.optional(v.string()) }), v.null()]),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdAnalyticsStatsHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  query: v.object({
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
  response: v.object({
    stats: v.object({
      totalViews: v.number(),
      totalStarts: v.number(),
      totalCompleted: v.number(),
    }),
  }),
})

export const patchV1WorkspacesWorkspaceIdSpacesSpaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
    spaceId: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  json: v.partial(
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
  response: v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]),
})

export const getV1WorkspacesHandler = defineHandler({
  response: v.object({
    workspaces: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        icon: v.union([v.string(), v.null()]),
        plan: v.picklist([
          'FREE',
          'STARTER',
          'PRO',
          'LIFETIME',
          'OFFERED',
          'CUSTOM',
          'UNLIMITED',
          'ENTERPRISE',
        ]),
      }),
    ),
  }),
})

export const postV1WorkspacesHandler = defineHandler({
  json: v.object({ icon: v.optional(v.string()), name: v.string() }),
  response: v.object({
    workspace: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      icon: v.union([v.string(), v.null()]),
      plan: v.picklist([
        'FREE',
        'STARTER',
        'PRO',
        'LIFETIME',
        'OFFERED',
        'CUSTOM',
        'UNLIMITED',
        'ENTERPRISE',
      ]),
      stripeId: v.union([v.string(), v.null()]),
      settings: v.union([v.object({}), v.null()]),
      isSuspended: v.boolean(),
      isPastDue: v.boolean(),
      isVerified: v.union([v.boolean(), v.null()]),
      chatsHardLimit: v.union([v.number(), v.null()]),
      lastActivityAt: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    }),
  }),
})

export const getV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({
    workspace: v.union([
      v.object({
        id: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        name: v.string(),
        icon: v.union([v.string(), v.null()]),
        plan: v.picklist([
          'FREE',
          'STARTER',
          'PRO',
          'LIFETIME',
          'OFFERED',
          'CUSTOM',
          'UNLIMITED',
          'ENTERPRISE',
        ]),
        stripeId: v.union([v.string(), v.null()]),
        settings: v.union([v.object({}), v.null()]),
        customChatsLimit: v.union([v.number(), v.null()]),
        customSeatsLimit: v.union([v.number(), v.null()]),
        isSuspended: v.boolean(),
        isPastDue: v.boolean(),
        isVerified: v.union([v.boolean(), v.null()]),
        chatsHardLimit: v.union([v.number(), v.null()]),
        lastActivityAt: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      }),
      v.object({
        id: v.string(),
        name: v.string(),
        icon: v.union([v.string(), v.null()]),
        plan: v.picklist([
          'FREE',
          'STARTER',
          'PRO',
          'LIFETIME',
          'OFFERED',
          'CUSTOM',
          'UNLIMITED',
          'ENTERPRISE',
        ]),
        isSuspended: v.boolean(),
        isPastDue: v.boolean(),
        isVerified: v.union([v.boolean(), v.null()]),
      }),
    ]),
    currentUserMode: v.picklist(['read', 'write', 'guest']),
  }),
})

export const deleteV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({ message: v.string() }),
})

export const patchV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  json: v.partial(v.object({ name: v.string(), icon: v.string() })),
  response: v.object({
    workspace: v.object({ name: v.string(), icon: v.union([v.string(), v.null()]) }),
  }),
})

export const getV1WorkspacesWorkspaceIdMembersHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({
    members: v.array(
      v.object({
        workspaceId: v.string(),
        userId: v.string(),
        user: v.object({
          name: v.union([v.string(), v.null()]),
          email: v.union([v.string(), v.null()]),
          image: v.union([v.string(), v.null()]),
        }),
        role: v.picklist(['ADMIN', 'MEMBER', 'GUEST']),
      }),
    ),
  }),
})

export const getV1WorkspacesWorkspaceIdInvitationsHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({
    invitations: v.array(
      v.object({
        id: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        email: v.string(),
        type: v.picklist(['ADMIN', 'MEMBER', 'GUEST']),
      }),
    ),
  }),
})

export const getV1TypebotsHandler = defineHandler({
  query: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
    folderId: v.optional(v.string()),
  }),
  response: v.object({
    typebots: v.array(
      v.object({
        name: v.string(),
        icon: v.union([v.string(), v.null()]),
        id: v.string(),
        spaceId: v.union([v.string(), v.null()]),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        publishedTypebotId: v.optional(v.string()),
        accessRight: v.picklist(['read', 'write', 'guest']),
      }),
    ),
  }),
})

export const postV1TypebotsHandler = defineHandler({
  json: v.object({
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
                  v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
              v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
  response: v.object({
    typebot: v.object({
      version: v.picklist(['6', '6.1']),
      id: v.string(),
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
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('text'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        html: v.string(),
                        richText: v.array(v.union([v.any(), v.null()])),
                        plainText: v.string(),
                      }),
                    ),
                  ),
                }),
                ImageSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('video'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        id: v.string(),
                        type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        height: v.any(),
                        aspectRatio: v.string(),
                        maxWidth: v.string(),
                        queryParamsStr: v.string(),
                        areControlsDisplayed: v.boolean(),
                        isAutoplayEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('embed'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        height: v.any(),
                        waitForEvent: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            name: v.string(),
                            saveDataInVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
                AudioSchema,
              ]),
              v.union([
                TextInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                        ]),
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('Google Analytics'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        trackingId: v.string(),
                        category: v.string(),
                        action: v.string(),
                        label: v.string(),
                        value: v.any(),
                        sendTo: v.string(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('OpenAI'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          task: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          credentialsId: v.string(),
                          baseUrl: v.string(),
                          apiVersion: v.string(),
                        }),
                      ),
                      v.object({
                        task: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        advancedSettings: v.optional(v.partial(v.object({ temperature: v.any() }))),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                        credentialsId: v.optional(v.string()),
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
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
                          v.partial(v.object({ id: v.any(), variableId: v.any(), value: v.any() })),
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
                            queryParams: v.array(v.union([v.any(), v.null()])),
                            headers: v.array(v.union([v.any(), v.null()])),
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
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      AskAssistantSchema,
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Ask Model'),
                        model: v.optional(v.string()),
                        message: v.optional(v.string()),
                        instructions: v.optional(v.string()),
                        responseIdVariableId: v.optional(v.string()),
                        fileSearchVectorStoreIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        fileSearchMaxNumResults: v.optional(v.any()),
                        fileSearchScoreThreshold: v.optional(v.any()),
                        webSearchEnabled: v.optional(v.boolean()),
                        codeInterpreterEnabled: v.optional(v.boolean()),
                        functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('dify-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        query: v.optional(v.string()),
                        conversationVariableId: v.optional(v.string()),
                        user: v.optional(v.string()),
                        inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                        responseMapping: v.optional(v.any()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('mistral'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('anthropic'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        systemMessage: v.optional(v.string()),
                        temperature: v.optional(v.any()),
                        maxTokens: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('together-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('open-router'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('groq'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('perplexity'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('deepseek'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('blink'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      GetUsersSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Send Feed Event'),
                        categoryId: v.optional(v.string()),
                        ribbonColor: v.optional(v.string()),
                        sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                        allowComments: v.optional(v.boolean()),
                        allowReactions: v.optional(v.boolean()),
                        userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        pushNotification: v.optional(
                          v.partial(v.object({ title: v.any(), text: v.any() })),
                        ),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      SendChatMessageSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Redirect'),
                        url: v.optional(v.string()),
                      }),
                    ]),
                  ),
                }),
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
            v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
      selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
                v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
          whatsApp: v.any(),
          publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
          security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
        }),
      ),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      icon: v.union([v.string(), v.null()]),
      folderId: v.union([v.string(), v.null()]),
      publicId: v.union([v.string(), v.null()]),
      customDomain: v.union([v.string(), v.null()]),
      workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
      resultsTablePreferences: v.union([
        v.object({
          columnsOrder: v.array(v.string()),
          columnsVisibility: v.record(v.string(), v.boolean()),
          columnsWidth: v.record(v.string(), v.number()),
        }),
        v.null(),
      ]),
      isArchived: v.boolean(),
      isClosed: v.boolean(),
      whatsAppCredentialsId: v.union([v.string(), v.null()]),
      riskLevel: v.union([v.number(), v.null()]),
      spaceId: v.union([v.string(), v.null()]),
    }),
  }),
})

export const getV1TypebotsTypebotIdHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  query: v.object({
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
  response: v.object({
    typebot: v.union([
      v.object({
        version: v.picklist(['6', '6.1']),
        id: v.string(),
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
                v.union([
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('text'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          html: v.string(),
                          richText: v.array(v.union([v.any(), v.null()])),
                          plainText: v.string(),
                        }),
                      ),
                    ),
                  }),
                  ImageSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('video'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          url: v.string(),
                          id: v.string(),
                          type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                          height: v.any(),
                          aspectRatio: v.string(),
                          maxWidth: v.string(),
                          queryParamsStr: v.string(),
                          areControlsDisplayed: v.boolean(),
                          isAutoplayEnabled: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('embed'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          url: v.string(),
                          height: v.any(),
                          waitForEvent: v.partial(
                            v.object({
                              isEnabled: v.any(),
                              name: v.any(),
                              saveDataInVariableId: v.any(),
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                  AudioSchema,
                ]),
                v.union([
                  TextInputSchema,
                  EmailInputSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('number input'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          variableId: v.string(),
                          labels: v.partial(v.object({ placeholder: v.any(), button: v.any() })),
                          min: v.any(),
                          max: v.any(),
                          step: v.any(),
                          locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                          style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                          currency: v.string(),
                          unit: v.picklist([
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
                          ]),
                        }),
                      ),
                    ),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('rating input'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          variableId: v.string(),
                          buttonType: v.union([v.any(), v.any()]),
                          length: v.number(),
                          startsAt: v.any(),
                          labels: v.partial(
                            v.object({ left: v.any(), right: v.any(), button: v.any() }),
                          ),
                          customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                          isOneClickSubmitEnabled: v.boolean(),
                        }),
                      ),
                    ),
                  }),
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
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('Google Analytics'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          trackingId: v.string(),
                          category: v.string(),
                          action: v.string(),
                          label: v.string(),
                          value: v.any(),
                          sendTo: v.string(),
                        }),
                      ),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('OpenAI'),
                    options: v.optional(
                      v.union([
                        v.partial(
                          v.object({
                            task: v.any(),
                            credentialsId: v.any(),
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                          }),
                        ),
                        v.partial(
                          v.object({
                            task: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            advancedSettings: v.any(),
                            responseMapping: v.any(),
                            credentialsId: v.any(),
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                          }),
                        ),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ]),
                    ),
                  }),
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
                          variablesForTest: v.array(v.union([v.any(), v.null()])),
                          responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                        v.partial(
                          v.object({
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            message: v.any(),
                            instructions: v.any(),
                            responseIdVariableId: v.any(),
                            fileSearchVectorStoreIds: v.any(),
                            fileSearchMaxNumResults: v.any(),
                            fileSearchScoreThreshold: v.any(),
                            webSearchEnabled: v.any(),
                            codeInterpreterEnabled: v.any(),
                            functions: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                        v.partial(
                          v.object({
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            prompt: v.any(),
                            variablesToExtract: v.any(),
                          }),
                        ),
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
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('dify-ai'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            query: v.any(),
                            conversationVariableId: v.any(),
                            user: v.any(),
                            inputs: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                        QueryKnowledgeBaseSchema,
                      ]),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('mistral'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            prompt: v.any(),
                            variablesToExtract: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  ElevenlabsSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('anthropic'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            systemMessage: v.any(),
                            temperature: v.any(),
                            maxTokens: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            prompt: v.any(),
                            variablesToExtract: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('together-ai'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('open-router'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  NocodbSchema,
                  SegmentSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('groq'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  ZendeskSchema,
                  PosthogSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('perplexity'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('deepseek'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            tools: v.any(),
                            temperature: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                      ]),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('blink'),
                    options: v.optional(
                      v.union([
                        v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                        GetUsersSchema,
                        v.partial(
                          v.object({
                            credentialsId: v.any(),
                            action: v.any(),
                            categoryId: v.any(),
                            ribbonColor: v.any(),
                            sections: v.any(),
                            allowComments: v.any(),
                            allowReactions: v.any(),
                            userIds: v.any(),
                            groupIds: v.any(),
                            pushNotification: v.any(),
                            responseMapping: v.any(),
                          }),
                        ),
                        SendChatMessageSchema,
                        v.partial(
                          v.object({ credentialsId: v.any(), action: v.any(), url: v.any() }),
                        ),
                      ]),
                    ),
                  }),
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
              v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
        selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
                  v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
            whatsApp: v.any(),
            publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
            security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
          }),
        ),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        icon: v.union([v.string(), v.null()]),
        folderId: v.union([v.string(), v.null()]),
        publicId: v.union([v.string(), v.null()]),
        customDomain: v.union([v.string(), v.null()]),
        workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
        resultsTablePreferences: v.union([
          v.object({
            columnsOrder: v.array(v.string()),
            columnsVisibility: v.record(v.string(), v.boolean()),
            columnsWidth: v.record(v.string(), v.number()),
          }),
          v.null(),
        ]),
        isArchived: v.boolean(),
        isClosed: v.boolean(),
        whatsAppCredentialsId: v.union([v.string(), v.null()]),
        riskLevel: v.union([v.number(), v.null()]),
        spaceId: v.union([v.string(), v.null()]),
      }),
      v.object({
        version: v.picklist(['3', '4', '5']),
        id: v.string(),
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
                v.union([
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('text'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          html: v.string(),
                          richText: v.array(v.union([v.any(), v.null()])),
                          plainText: v.string(),
                        }),
                      ),
                    ),
                  }),
                  ImageSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('video'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          url: v.string(),
                          id: v.string(),
                          type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                          height: v.any(),
                          aspectRatio: v.string(),
                          maxWidth: v.string(),
                          queryParamsStr: v.string(),
                          areControlsDisplayed: v.boolean(),
                          isAutoplayEnabled: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('embed'),
                    content: v.optional(
                      v.partial(
                        v.object({
                          url: v.string(),
                          height: v.any(),
                          waitForEvent: v.partial(
                            v.object({
                              isEnabled: v.any(),
                              name: v.any(),
                              saveDataInVariableId: v.any(),
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                  AudioSchema,
                ]),
                v.union([
                  TextInputSchema,
                  EmailInputSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('number input'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          variableId: v.string(),
                          labels: v.partial(v.object({ placeholder: v.any(), button: v.any() })),
                          min: v.any(),
                          max: v.any(),
                          step: v.any(),
                          locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                          style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                          currency: v.string(),
                          unit: v.picklist([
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
                          ]),
                        }),
                      ),
                    ),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('rating input'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          variableId: v.string(),
                          buttonType: v.union([v.any(), v.any()]),
                          length: v.number(),
                          startsAt: v.any(),
                          labels: v.partial(
                            v.object({ left: v.any(), right: v.any(), button: v.any() }),
                          ),
                          customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                          isOneClickSubmitEnabled: v.boolean(),
                        }),
                      ),
                    ),
                  }),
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
                        v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
                      ),
                    ),
                  }),
                ]),
                v.union([
                  ChatwootSchema,
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('Google Analytics'),
                    options: v.optional(
                      v.partial(
                        v.object({
                          trackingId: v.string(),
                          category: v.string(),
                          action: v.string(),
                          label: v.string(),
                          value: v.any(),
                          sendTo: v.string(),
                        }),
                      ),
                    ),
                  }),
                  v.object({
                    id: v.string(),
                    outgoingEdgeId: v.optional(v.string()),
                    type: v.literal('OpenAI'),
                    options: v.optional(
                      v.union([
                        v.partial(
                          v.object({
                            task: v.any(),
                            credentialsId: v.any(),
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                          }),
                        ),
                        v.partial(
                          v.object({
                            task: v.any(),
                            model: v.any(),
                            messages: v.any(),
                            advancedSettings: v.any(),
                            responseMapping: v.any(),
                            credentialsId: v.any(),
                            baseUrl: v.any(),
                            apiVersion: v.any(),
                          }),
                        ),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ]),
                    ),
                  }),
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
                          variablesForTest: v.array(v.union([v.any(), v.null()])),
                          responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                          variablesForTest: v.array(v.union([v.any(), v.null()])),
                          responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                          variablesForTest: v.array(v.union([v.any(), v.null()])),
                          responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                          variablesForTest: v.array(v.union([v.any(), v.null()])),
                          responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
              v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
        selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
                  v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
            whatsApp: v.any(),
            publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
            security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
          }),
        ),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        icon: v.union([v.string(), v.null()]),
        folderId: v.union([v.string(), v.null()]),
        publicId: v.union([v.string(), v.null()]),
        customDomain: v.union([v.string(), v.null()]),
        workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
        resultsTablePreferences: v.union([
          v.object({
            columnsOrder: v.array(v.string()),
            columnsVisibility: v.record(v.string(), v.boolean()),
            columnsWidth: v.record(v.string(), v.number()),
          }),
          v.null(),
        ]),
        isArchived: v.boolean(),
        isClosed: v.boolean(),
        whatsAppCredentialsId: v.union([v.string(), v.null()]),
        riskLevel: v.union([v.number(), v.null()]),
        spaceId: v.union([v.string(), v.null()]),
      }),
    ]),
    currentUserMode: v.picklist(['guest', 'read', 'write']),
  }),
})

export const deleteV1TypebotsTypebotIdHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  response: v.object({ message: v.literal('success') }),
})

export const patchV1TypebotsTypebotIdHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  json: v.object({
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  response: v.object({
    typebot: v.object({
      version: v.picklist(['6', '6.1']),
      id: v.string(),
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
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('text'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        html: v.string(),
                        richText: v.array(v.union([v.any(), v.null()])),
                        plainText: v.string(),
                      }),
                    ),
                  ),
                }),
                ImageSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('video'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        id: v.string(),
                        type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        height: v.any(),
                        aspectRatio: v.string(),
                        maxWidth: v.string(),
                        queryParamsStr: v.string(),
                        areControlsDisplayed: v.boolean(),
                        isAutoplayEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('embed'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        height: v.any(),
                        waitForEvent: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            name: v.string(),
                            saveDataInVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
                AudioSchema,
              ]),
              v.union([
                TextInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                        ]),
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('Google Analytics'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        trackingId: v.string(),
                        category: v.string(),
                        action: v.string(),
                        label: v.string(),
                        value: v.any(),
                        sendTo: v.string(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('OpenAI'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          task: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          credentialsId: v.string(),
                          baseUrl: v.string(),
                          apiVersion: v.string(),
                        }),
                      ),
                      v.object({
                        task: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        advancedSettings: v.optional(v.partial(v.object({ temperature: v.any() }))),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                        credentialsId: v.optional(v.string()),
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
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
                          v.partial(v.object({ id: v.any(), variableId: v.any(), value: v.any() })),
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
                            queryParams: v.array(v.union([v.any(), v.null()])),
                            headers: v.array(v.union([v.any(), v.null()])),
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
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      AskAssistantSchema,
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Ask Model'),
                        model: v.optional(v.string()),
                        message: v.optional(v.string()),
                        instructions: v.optional(v.string()),
                        responseIdVariableId: v.optional(v.string()),
                        fileSearchVectorStoreIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        fileSearchMaxNumResults: v.optional(v.any()),
                        fileSearchScoreThreshold: v.optional(v.any()),
                        webSearchEnabled: v.optional(v.boolean()),
                        codeInterpreterEnabled: v.optional(v.boolean()),
                        functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('dify-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        query: v.optional(v.string()),
                        conversationVariableId: v.optional(v.string()),
                        user: v.optional(v.string()),
                        inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                        responseMapping: v.optional(v.any()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('mistral'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('anthropic'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        systemMessage: v.optional(v.string()),
                        temperature: v.optional(v.any()),
                        maxTokens: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('together-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('open-router'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('groq'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('perplexity'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('deepseek'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('blink'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      GetUsersSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Send Feed Event'),
                        categoryId: v.optional(v.string()),
                        ribbonColor: v.optional(v.string()),
                        sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                        allowComments: v.optional(v.boolean()),
                        allowReactions: v.optional(v.boolean()),
                        userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        pushNotification: v.optional(
                          v.partial(v.object({ title: v.any(), text: v.any() })),
                        ),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      SendChatMessageSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Redirect'),
                        url: v.optional(v.string()),
                      }),
                    ]),
                  ),
                }),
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
            v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
      selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
                v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
          whatsApp: v.any(),
          publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
          security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
        }),
      ),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      icon: v.union([v.string(), v.null()]),
      folderId: v.union([v.string(), v.null()]),
      publicId: v.union([v.string(), v.null()]),
      customDomain: v.union([v.string(), v.null()]),
      workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
      resultsTablePreferences: v.union([
        v.object({
          columnsOrder: v.array(v.string()),
          columnsVisibility: v.record(v.string(), v.boolean()),
          columnsWidth: v.record(v.string(), v.number()),
        }),
        v.null(),
      ]),
      isArchived: v.boolean(),
      isClosed: v.boolean(),
      whatsAppCredentialsId: v.union([v.string(), v.null()]),
      riskLevel: v.union([v.number(), v.null()]),
      spaceId: v.union([v.string(), v.null()]),
    }),
  }),
})

export const postV1TypebotsTypebotIdPublishHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  response: v.object({
    message: v.literal('success'),
    warnings: v.optional(
      v.array(v.object({ type: v.literal('trademarkInfringement'), trademark: v.string() })),
    ),
  }),
})

export const postV1TypebotsTypebotIdUnpublishHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  response: v.object({ message: v.literal('success') }),
})

export const getV1TypebotsTypebotIdPublishedTypebotHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  query: v.object({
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
  response: v.object({
    publishedTypebot: v.union([
      v.union([
        v.object({
          id: v.string(),
          version: v.picklist(['6', '6.1']),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          lastActivityAt: v.optional(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
          ),
          typebotId: v.string(),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            html: v.string(),
                            richText: v.array(v.union([v.any(), v.null()])),
                            plainText: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            id: v.string(),
                            type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            height: v.any(),
                            aspectRatio: v.string(),
                            maxWidth: v.string(),
                            queryParamsStr: v.string(),
                            areControlsDisplayed: v.boolean(),
                            isAutoplayEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            height: v.any(),
                            waitForEvent: v.partial(
                              v.object({
                                isEnabled: v.any(),
                                name: v.any(),
                                saveDataInVariableId: v.any(),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            labels: v.partial(v.object({ placeholder: v.any(), button: v.any() })),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                            currency: v.string(),
                            unit: v.picklist([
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
                            ]),
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            buttonType: v.union([v.any(), v.any()]),
                            length: v.number(),
                            startsAt: v.any(),
                            labels: v.partial(
                              v.object({ left: v.any(), right: v.any(), button: v.any() }),
                            ),
                            customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                            isOneClickSubmitEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.string(),
                            category: v.string(),
                            action: v.string(),
                            label: v.string(),
                            value: v.any(),
                            sendTo: v.string(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              task: v.any(),
                              credentialsId: v.any(),
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              task: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              advancedSettings: v.any(),
                              responseMapping: v.any(),
                              credentialsId: v.any(),
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                            }),
                          ),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ]),
                      ),
                    }),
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
                            variablesForTest: v.array(v.union([v.any(), v.null()])),
                            responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                          v.partial(
                            v.object({
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              message: v.any(),
                              instructions: v.any(),
                              responseIdVariableId: v.any(),
                              fileSearchVectorStoreIds: v.any(),
                              fileSearchMaxNumResults: v.any(),
                              fileSearchScoreThreshold: v.any(),
                              webSearchEnabled: v.any(),
                              codeInterpreterEnabled: v.any(),
                              functions: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              prompt: v.any(),
                              variablesToExtract: v.any(),
                            }),
                          ),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('dify-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              query: v.any(),
                              conversationVariableId: v.any(),
                              user: v.any(),
                              inputs: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                          QueryKnowledgeBaseSchema,
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('mistral'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              prompt: v.any(),
                              variablesToExtract: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    ElevenlabsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('anthropic'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              systemMessage: v.any(),
                              temperature: v.any(),
                              maxTokens: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              prompt: v.any(),
                              variablesToExtract: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('together-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('open-router'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('groq'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('perplexity'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('deepseek'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              tools: v.any(),
                              temperature: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('blink'),
                      options: v.optional(
                        v.union([
                          v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                          GetUsersSchema,
                          v.partial(
                            v.object({
                              credentialsId: v.any(),
                              action: v.any(),
                              categoryId: v.any(),
                              ribbonColor: v.any(),
                              sections: v.any(),
                              allowComments: v.any(),
                              allowReactions: v.any(),
                              userIds: v.any(),
                              groupIds: v.any(),
                              pushNotification: v.any(),
                              responseMapping: v.any(),
                            }),
                          ),
                          SendChatMessageSchema,
                          v.partial(
                            v.object({ credentialsId: v.any(), action: v.any(), url: v.any() }),
                          ),
                        ]),
                      ),
                    }),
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
              whatsApp: v.any(),
              publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
              security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
            }),
          ),
        }),
        v.object({
          id: v.string(),
          version: v.picklist(['3', '4', '5']),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          lastActivityAt: v.optional(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
          ),
          typebotId: v.string(),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            html: v.string(),
                            richText: v.array(v.union([v.any(), v.null()])),
                            plainText: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            id: v.string(),
                            type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            height: v.any(),
                            aspectRatio: v.string(),
                            maxWidth: v.string(),
                            queryParamsStr: v.string(),
                            areControlsDisplayed: v.boolean(),
                            isAutoplayEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            height: v.any(),
                            waitForEvent: v.partial(
                              v.object({
                                isEnabled: v.any(),
                                name: v.any(),
                                saveDataInVariableId: v.any(),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            labels: v.partial(v.object({ placeholder: v.any(), button: v.any() })),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                            currency: v.string(),
                            unit: v.picklist([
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
                            ]),
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            buttonType: v.union([v.any(), v.any()]),
                            length: v.number(),
                            startsAt: v.any(),
                            labels: v.partial(
                              v.object({ left: v.any(), right: v.any(), button: v.any() }),
                            ),
                            customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                            isOneClickSubmitEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.string(),
                            category: v.string(),
                            action: v.string(),
                            label: v.string(),
                            value: v.any(),
                            sendTo: v.string(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              task: v.any(),
                              credentialsId: v.any(),
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              task: v.any(),
                              model: v.any(),
                              messages: v.any(),
                              advancedSettings: v.any(),
                              responseMapping: v.any(),
                              credentialsId: v.any(),
                              baseUrl: v.any(),
                              apiVersion: v.any(),
                            }),
                          ),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ]),
                      ),
                    }),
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
                            variablesForTest: v.array(v.union([v.any(), v.null()])),
                            responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                            variablesForTest: v.array(v.union([v.any(), v.null()])),
                            responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                            variablesForTest: v.array(v.union([v.any(), v.null()])),
                            responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
                            variablesForTest: v.array(v.union([v.any(), v.null()])),
                            responseVariableMapping: v.array(v.union([v.any(), v.null()])),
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
          events: v.null(),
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
              whatsApp: v.any(),
              publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
              security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
            }),
          ),
        }),
      ]),
      v.null(),
    ]),
    version: v.optional(
      v.pipe(
        v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
        v.description(
          'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
        ),
      ),
    ),
  }),
})

export const postV1TypebotsImportHandler = defineHandler({
  json: v.object({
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
  response: v.object({
    typebot: v.object({
      version: v.picklist(['6', '6.1']),
      id: v.string(),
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
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('text'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        html: v.string(),
                        richText: v.array(v.union([v.any(), v.null()])),
                        plainText: v.string(),
                      }),
                    ),
                  ),
                }),
                ImageSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('video'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        id: v.string(),
                        type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        height: v.any(),
                        aspectRatio: v.string(),
                        maxWidth: v.string(),
                        queryParamsStr: v.string(),
                        areControlsDisplayed: v.boolean(),
                        isAutoplayEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('embed'),
                  content: v.optional(
                    v.partial(
                      v.object({
                        url: v.string(),
                        height: v.any(),
                        waitForEvent: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            name: v.string(),
                            saveDataInVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
                AudioSchema,
              ]),
              v.union([
                TextInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                        ]),
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('Google Analytics'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        trackingId: v.string(),
                        category: v.string(),
                        action: v.string(),
                        label: v.string(),
                        value: v.any(),
                        sendTo: v.string(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('OpenAI'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          task: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          credentialsId: v.string(),
                          baseUrl: v.string(),
                          apiVersion: v.string(),
                        }),
                      ),
                      v.object({
                        task: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        advancedSettings: v.optional(v.partial(v.object({ temperature: v.any() }))),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                        credentialsId: v.optional(v.string()),
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ]),
                  ),
                }),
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
                          v.partial(v.object({ id: v.any(), variableId: v.any(), value: v.any() })),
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
                            queryParams: v.array(v.union([v.any(), v.null()])),
                            headers: v.array(v.union([v.any(), v.null()])),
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
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      AskAssistantSchema,
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Ask Model'),
                        model: v.optional(v.string()),
                        message: v.optional(v.string()),
                        instructions: v.optional(v.string()),
                        responseIdVariableId: v.optional(v.string()),
                        fileSearchVectorStoreIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        fileSearchMaxNumResults: v.optional(v.any()),
                        fileSearchScoreThreshold: v.optional(v.any()),
                        webSearchEnabled: v.optional(v.boolean()),
                        codeInterpreterEnabled: v.optional(v.boolean()),
                        functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        baseUrl: v.optional(v.string()),
                        apiVersion: v.optional(v.string()),
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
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
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('dify-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        query: v.optional(v.string()),
                        conversationVariableId: v.optional(v.string()),
                        user: v.optional(v.string()),
                        inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                        responseMapping: v.optional(v.any()),
                      }),
                      QueryKnowledgeBaseSchema,
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('mistral'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ElevenlabsSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('anthropic'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create Chat Message'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        systemMessage: v.optional(v.string()),
                        temperature: v.optional(v.any()),
                        maxTokens: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Generate variables'),
                        model: v.optional(v.string()),
                        prompt: v.optional(v.string()),
                        variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('together-ai'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('open-router'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                NocodbSchema,
                SegmentSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('groq'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                ZendeskSchema,
                PosthogSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('perplexity'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('deepseek'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Create chat completion'),
                        model: v.optional(v.string()),
                        messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                        tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                        temperature: v.optional(v.any()),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                    ]),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('blink'),
                  options: v.optional(
                    v.union([
                      v.partial(
                        v.object({
                          credentialsId: v.string(),
                          action: v.custom<unknown>(
                            (input) => !v.safeParse(v.any(), input).success,
                          ),
                        }),
                      ),
                      GetUsersSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Send Feed Event'),
                        categoryId: v.optional(v.string()),
                        ribbonColor: v.optional(v.string()),
                        sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                        allowComments: v.optional(v.boolean()),
                        allowReactions: v.optional(v.boolean()),
                        userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                        pushNotification: v.optional(
                          v.partial(v.object({ title: v.any(), text: v.any() })),
                        ),
                        responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                      }),
                      SendChatMessageSchema,
                      v.object({
                        credentialsId: v.optional(v.string()),
                        action: v.literal('Redirect'),
                        url: v.optional(v.string()),
                      }),
                    ]),
                  ),
                }),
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
            v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
      selectedThemeTemplateId: v.union([v.string(), v.null()]),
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
                v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
          whatsApp: v.any(),
          publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
          security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
        }),
      ),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      icon: v.union([v.string(), v.null()]),
      folderId: v.union([v.string(), v.null()]),
      publicId: v.union([v.string(), v.null()]),
      customDomain: v.union([v.string(), v.null()]),
      workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
      resultsTablePreferences: v.union([
        v.object({
          columnsOrder: v.array(v.string()),
          columnsVisibility: v.record(v.string(), v.boolean()),
          columnsWidth: v.record(v.string(), v.number()),
        }),
        v.null(),
      ]),
      isArchived: v.boolean(),
      isClosed: v.boolean(),
      whatsAppCredentialsId: v.union([v.string(), v.null()]),
      riskLevel: v.union([v.number(), v.null()]),
      spaceId: v.union([v.string(), v.null()]),
    }),
  }),
})

export const getV1TypebotsTypebotIdWebhookBlocksHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  response: v.object({
    webhookBlocks: v.array(
      v.object({
        id: v.string(),
        type: v.picklist(['Webhook', 'Zapier', 'Make.com', 'Pabbly']),
        label: v.string(),
        url: v.optional(v.string()),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleHandler = defineHandler({
  param: v.object({ typebotId: v.string(), blockId: v.string() }),
  response: v.object({
    resultExample: v.pipe(v.record(v.string(), v.any()), v.description('Can contain any fields.')),
  }),
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeHandler = defineHandler({
  param: v.object({ typebotId: v.string(), blockId: v.string() }),
  json: v.object({ url: v.string() }),
  response: v.object({ id: v.string(), url: v.union([v.string(), v.null()]) }),
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeHandler = defineHandler({
  param: v.object({ typebotId: v.string(), blockId: v.string() }),
  response: v.object({ id: v.string(), url: v.union([v.string(), v.null()]) }),
})

export const getV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  query: v.object({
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
  response: v.object({
    results: v.array(
      v.object({
        id: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        typebotId: v.string(),
        variables: v.array(
          v.object({
            id: v.string(),
            name: v.string(),
            isSessionVariable: v.optional(v.boolean()),
            value: v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
          }),
        ),
        isCompleted: v.boolean(),
        hasStarted: v.union([v.boolean(), v.null()]),
        isArchived: v.union([v.boolean(), v.null()]),
        lastChatSessionId: v.union([v.string(), v.null()]),
        answers: v.array(
          v.object({
            blockId: v.string(),
            content: v.string(),
            attachedFileUrls: v.optional(v.array(v.string())),
          }),
        ),
      }),
    ),
    nextCursor: v.optional(v.union([v.number(), v.null()])),
  }),
})

export const deleteV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  json: v.partial(
    v.object({
      resultIds: v.pipe(
        v.string(),
        v.description(
          'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
        ),
      ),
    }),
  ),
  response: v.union([
    v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
    v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
  ]),
})

export const getV1TypebotsTypebotIdResultsResultIdHandler = defineHandler({
  param: v.object({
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
  response: v.object({
    result: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      typebotId: v.string(),
      variables: v.array(
        v.object({
          id: v.string(),
          name: v.string(),
          isSessionVariable: v.optional(v.boolean()),
          value: v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
        }),
      ),
      isCompleted: v.boolean(),
      hasStarted: v.union([v.boolean(), v.null()]),
      isArchived: v.union([v.boolean(), v.null()]),
      lastChatSessionId: v.union([v.string(), v.null()]),
      answers: v.array(
        v.object({
          blockId: v.string(),
          content: v.string(),
          attachedFileUrls: v.optional(v.array(v.string())),
        }),
      ),
    }),
  }),
})

export const getV1TypebotsTypebotIdResultsResultIdTranscriptHandler = defineHandler({
  param: v.object({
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
  response: v.object({
    transcript: v.array(
      v.object({
        role: v.picklist(['bot', 'user']),
        type: v.picklist(['text', 'image', 'video', 'audio']),
        text: v.optional(v.string()),
        image: v.optional(v.string()),
        video: v.optional(v.string()),
        audio: v.optional(v.string()),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdResultsResultIdLogsHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
    resultId: v.string(),
  }),
  response: v.object({
    logs: v.array(
      v.object({
        id: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        resultId: v.string(),
        status: v.string(),
        description: v.string(),
        details: v.union([v.string(), v.null()]),
        context: v.union([v.string(), v.null()]),
      }),
    ),
  }),
})

export const getV1ThemeTemplatesHandler = defineHandler({
  query: v.object({ workspaceId: v.string() }),
  response: v.object({
    themeTemplates: v.array(
      v.object({
        id: v.string(),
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
  }),
})

export const putV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: v.object({ themeTemplateId: v.string() }),
  json: v.object({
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
  response: v.object({
    themeTemplate: v.object({
      id: v.string(),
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
      workspaceId: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const deleteV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: v.object({ themeTemplateId: v.string() }),
  json: v.object({ workspaceId: v.string() }),
  response: v.object({
    themeTemplate: v.object({
      id: v.string(),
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
      workspaceId: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const getV1TypebotsTypebotIdCollaboratorsHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  response: v.object({
    collaborators: v.array(
      v.object({
        type: v.picklist(['READ', 'WRITE', 'FULL_ACCESS']),
        userId: v.string(),
        typebotId: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user: v.object({
          name: v.union([v.string(), v.null()]),
          image: v.union([v.string(), v.null()]),
          email: v.union([v.string(), v.null()]),
        }),
      }),
    ),
  }),
})

export const getV1CustomDomainsHandler = defineHandler({
  query: v.object({ workspaceId: v.string() }),
  response: v.object({
    customDomains: v.array(
      v.object({
        name: v.optional(v.any()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
})

export const postV1CustomDomainsHandler = defineHandler({
  json: v.object({ workspaceId: v.string(), name: v.string() }),
  response: v.object({
    customDomain: v.object({
      name: v.optional(v.any()),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  }),
})

export const deleteV1CustomDomainsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({ workspaceId: v.string() }),
  response: v.object({ message: v.literal('success') }),
})

export const getV1CustomDomainsNameVerifyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ workspaceId: v.string() }),
  response: v.object({
    status: v.picklist([
      'Valid Configuration',
      'Invalid Configuration',
      'Domain Not Found',
      'Pending Verification',
      'Unknown Error',
    ]),
    domainJson: v.object({
      name: v.string(),
      apexName: v.string(),
      projectId: v.string(),
      redirect: v.union([v.string(), v.null()]),
      redirectStatusCode: v.union([v.number(), v.null()]),
      gitBranch: v.union([v.string(), v.null()]),
      updatedAt: v.union([v.number(), v.null()]),
      createdAt: v.union([v.number(), v.null()]),
      verified: v.boolean(),
      verification: v.optional(
        v.array(
          v.object({ type: v.string(), domain: v.string(), value: v.string(), reason: v.string() }),
        ),
      ),
    }),
  }),
})

export const getV1WhatsappPreviewWebhookHandler = defineHandler({
  query: v.object({ 'hub.challenge': v.string(), 'hub.verify_token': v.string() }),
  response: v.number(),
})

export const postV1WhatsappPreviewWebhookHandler = defineHandler({
  header: v.partial(v.object({ 'x-hub-signature-256': v.string() })),
  json: v.string(),
  response: v.literal('Message received'),
})

export const postV1TypebotsTypebotIdWhatsappStartPreviewHandler = defineHandler({
  param: v.object({ typebotId: v.string() }),
  json: v.object({
    to: v.pipe(v.string(), v.minCodePoints(1)),
    startFrom: v.optional(
      v.union([
        v.object({ type: v.literal('group'), groupId: v.string() }),
        v.object({ type: v.literal('event'), eventId: v.string() }),
      ]),
    ),
  }),
  response: v.object({ message: v.string() }),
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.string() }),
  query: v.object({ workspaceId: v.string() }),
  response: v.object({
    folder: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      parentFolderId: v.union([v.string(), v.null()]),
      workspaceId: v.string(),
    }),
  }),
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.string() }),
  json: v.object({ workspaceId: v.string() }),
  response: v.object({
    folder: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      parentFolderId: v.union([v.string(), v.null()]),
      workspaceId: v.string(),
    }),
  }),
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.string() }),
  json: v.object({
    workspaceId: v.string(),
    folder: v.partial(
      v.object({ name: v.string(), parentFolderId: v.union([v.string(), v.null()]) }),
    ),
  }),
  response: v.object({
    folder: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      parentFolderId: v.union([v.string(), v.null()]),
      workspaceId: v.string(),
    }),
  }),
})

export const getV1FoldersHandler = defineHandler({
  query: v.object({ workspaceId: v.string(), parentFolderId: v.optional(v.string()) }),
  response: v.object({
    folders: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
})

export const postV1FoldersHandler = defineHandler({
  json: v.object({
    id: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-z]+$/))),
    folderName: v.optional(v.string()),
    workspaceId: v.string(),
    parentFolderId: v.optional(v.string()),
  }),
  response: v.object({
    folder: v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      parentFolderId: v.union([v.string(), v.null()]),
      workspaceId: v.string(),
    }),
  }),
})

export const patchV1UsersMeHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    id: v.string(),
    name: v.union([v.string(), v.null()]),
    email: v.string(),
    image: v.union([v.string(), v.null()]),
    company: v.union([v.string(), v.null()]),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastActivityAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    graphNavigation: v.union([v.picklist(['MOUSE', 'TRACKPAD']), v.null()]),
    preferredAppAppearance: v.union([v.string(), v.null()]),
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
    preferredLanguage: v.union([v.string(), v.null()]),
    termsAcceptedAt: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  }),
})

export const getV1UsersMeApiTokensHandler = defineHandler({
  response: v.object({
    apiTokens: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
})

export const postV1UsersMeApiTokensHandler = defineHandler({
  json: v.object({ name: v.string() }),
  response: v.object({
    apiToken: v.object({
      id: v.string(),
      name: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      token: v.string(),
    }),
  }),
})

export const deleteV1UsersMeApiTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  response: v.object({
    apiToken: v.object({
      id: v.string(),
      name: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      token: v.string(),
      ownerId: v.string(),
    }),
  }),
})

export const postV1SessionsSessionIdContinueChatHandler = defineHandler({
  param: v.object({
    sessionId: v.pipe(
      v.string(),
      v.description('The session ID you got from the [startChat](./start-chat) response.'),
    ),
  }),
  json: v.object({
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
  response: v.object({
    lastMessageNewFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
        ),
      ),
    ),
    messages: v.array(
      v.intersect([
        v.object({ id: v.string() }),
        v.union([
          v.object({
            type: v.literal('text'),
            content: v.union([
              v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
              v.object({ type: v.literal('markdown'), markdown: v.string() }),
            ]),
          }),
          v.object({
            type: v.literal('image'),
            content: v.partial(
              v.object({
                url: v.string(),
                clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
              }),
            ),
          }),
          v.object({
            type: v.literal('video'),
            content: v.partial(
              v.object({
                url: v.string(),
                id: v.string(),
                type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                height: v.any(),
                aspectRatio: v.string(),
                maxWidth: v.string(),
                queryParamsStr: v.string(),
                areControlsDisplayed: v.boolean(),
                isAutoplayEnabled: v.boolean(),
              }),
            ),
          }),
          v.object({
            type: v.literal('audio'),
            content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
          }),
          v.object({
            type: v.literal('embed'),
            content: v.partial(
              v.object({
                url: v.string(),
                height: v.any(),
                waitForEvent: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    name: v.string(),
                    saveDataInVariableId: v.string(),
                  }),
                ),
              }),
            ),
          }),
          v.object({
            type: v.literal('custom-embed'),
            content: v.object({
              url: v.optional(v.string()),
              waitForEventFunction: v.optional(
                v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              ),
              initFunction: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
            }),
          }),
        ]),
      ]),
    ),
    input: v.optional(
      v.intersect([
        v.union([
          v.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('number input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
                    min: v.any(),
                    max: v.any(),
                    step: v.any(),
                    locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                    style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                    currency: v.string(),
                    unit: v.picklist([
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
                    ]),
                  }),
                ),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('rating input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                    length: v.number(),
                    startsAt: v.any(),
                    labels: v.partial(
                      v.object({ left: v.string(), right: v.string(), button: v.string() }),
                    ),
                    customIcon: v.partial(v.object({ isEnabled: v.boolean(), svg: v.string() })),
                    isOneClickSubmitEnabled: v.boolean(),
                  }),
                ),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          v.union([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('choice input'),
              items: v.array(
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ]),
        ]),
        v.partial(
          v.object({
            prefilledValue: v.string(),
            runtimeOptions: v.object({
              paymentIntentSecret: v.string(),
              amountLabel: v.string(),
              publicKey: v.string(),
            }),
          }),
        ),
      ]),
    ),
    clientSideActions: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({
              type: v.literal('scriptToExecute'),
              scriptToExecute: v.object({
                content: v.string(),
                isUnsafe: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                    ),
                  ),
                ),
                isCode: v.optional(v.boolean()),
                args: v.array(
                  v.object({
                    id: v.string(),
                    value: v.optional(
                      v.union([
                        v.union([
                          v.union([v.union([v.string(), v.number()]), v.boolean()]),
                          v.array(v.union([v.string(), v.null()])),
                        ]),
                        v.null(),
                      ]),
                    ),
                  }),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('redirect'),
              redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('chatwoot'),
              chatwoot: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('googleAnalytics'),
              googleAnalytics: v.partial(
                v.object({
                  trackingId: v.string(),
                  category: v.string(),
                  action: v.string(),
                  label: v.string(),
                  value: v.any(),
                  sendTo: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('wait'),
              wait: v.object({ secondsToWaitFor: v.number() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('setVariable'),
              setVariable: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('streamOpenAiChatCompletion'),
              streamOpenAiChatCompletion: v.object({
                messages: v.array(
                  v.partial(
                    v.object({
                      content: v.string(),
                      role: v.picklist(['system', 'user', 'assistant']),
                    }),
                  ),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('httpRequestToExecute'),
              httpRequestToExecute: v.object({
                url: v.string(),
                headers: v.optional(v.record(v.string(), v.string())),
                body: v.optional(v.any()),
                method: v.optional(
                  v.picklist([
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
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('startPropsToInject'),
              startPropsToInject: v.partial(
                v.object({
                  googleAnalyticsId: v.string(),
                  pixelIds: v.array(v.string()),
                  gtmId: v.string(),
                  customHeadCode: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('pixel'),
              pixel: v.union([
                v.partial(
                  v.object({
                    pixelId: v.string(),
                    isInitSkip: v.boolean(),
                    params: v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                    eventType: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                  }),
                ),
                LeadSchema,
                v.object({
                  pixelId: v.optional(v.string()),
                  isInitSkip: v.optional(v.boolean()),
                  params: v.optional(
                    v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                  ),
                  eventType: v.literal('Custom'),
                  name: v.optional(v.string()),
                }),
              ]),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('stream'),
              stream: v.literal(true),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('codeToExecute'),
              codeToExecute: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('listenForWebhook'),
              room: v.string(),
              token: v.string(),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
          ]),
        ),
        v.description('Actions to execute on the client side'),
      ),
    ),
    logs: v.optional(
      v.pipe(
        v.array(
          v.object({
            status: v.optional(v.string()),
            description: v.string(),
            details: v.optional(v.string()),
            context: v.optional(v.string()),
          }),
        ),
        v.description('Logs that were saved during the last execution'),
      ),
    ),
    dynamicTheme: v.optional(
      v.pipe(
        v.partial(
          v.object({
            hostAvatarUrl: v.string(),
            guestAvatarUrl: v.string(),
            backgroundUrl: v.string(),
          }),
        ),
        v.description(
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        ),
      ),
    ),
    progress: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
        ),
      ),
    ),
  }),
})

export const postV1TypebotsTypebotIdPreviewStartChatHandler = defineHandler({
  param: v.object({
    typebotId: v.pipe(
      v.string(),
      v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
    ),
  }),
  json: v.object({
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
        v.description('Override whether progress tracking is enabled for this preview session.'),
      ),
    ),
    textBubbleContentFormat: v.optional(v.picklist(['richText', 'markdown']), 'richText'),
  }),
  response: v.object({
    previewWebhookRoom: v.optional(
      v.pipe(
        v.string(),
        v.description('Webhook channel for a preview, independent of its session ID.'),
      ),
    ),
    sessionId: v.pipe(v.string(), v.description('To save and use for /continueChat requests.')),
    typebot: v.object({
      id: v.string(),
      version: v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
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
                v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
        }),
      ),
      publishedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
    lastMessageNewFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
        ),
      ),
    ),
    messages: v.array(
      v.intersect([
        v.object({ id: v.string() }),
        v.union([
          v.object({
            type: v.literal('text'),
            content: v.union([
              v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
              v.object({ type: v.literal('markdown'), markdown: v.string() }),
            ]),
          }),
          v.object({
            type: v.literal('image'),
            content: v.partial(
              v.object({
                url: v.string(),
                clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
              }),
            ),
          }),
          v.object({
            type: v.literal('video'),
            content: v.partial(
              v.object({
                url: v.string(),
                id: v.string(),
                type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                height: v.any(),
                aspectRatio: v.string(),
                maxWidth: v.string(),
                queryParamsStr: v.string(),
                areControlsDisplayed: v.boolean(),
                isAutoplayEnabled: v.boolean(),
              }),
            ),
          }),
          v.object({
            type: v.literal('audio'),
            content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
          }),
          v.object({
            type: v.literal('embed'),
            content: v.partial(
              v.object({
                url: v.string(),
                height: v.any(),
                waitForEvent: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    name: v.string(),
                    saveDataInVariableId: v.string(),
                  }),
                ),
              }),
            ),
          }),
          v.object({
            type: v.literal('custom-embed'),
            content: v.object({
              url: v.optional(v.string()),
              waitForEventFunction: v.optional(
                v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              ),
              initFunction: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
            }),
          }),
        ]),
      ]),
    ),
    input: v.optional(
      v.intersect([
        v.union([
          v.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('number input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
                    min: v.any(),
                    max: v.any(),
                    step: v.any(),
                    locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                    style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                    currency: v.string(),
                    unit: v.picklist([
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
                    ]),
                  }),
                ),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('rating input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                    length: v.number(),
                    startsAt: v.any(),
                    labels: v.partial(
                      v.object({ left: v.string(), right: v.string(), button: v.string() }),
                    ),
                    customIcon: v.partial(v.object({ isEnabled: v.boolean(), svg: v.string() })),
                    isOneClickSubmitEnabled: v.boolean(),
                  }),
                ),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          v.union([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('choice input'),
              items: v.array(
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ]),
        ]),
        v.partial(
          v.object({
            prefilledValue: v.string(),
            runtimeOptions: v.object({
              paymentIntentSecret: v.string(),
              amountLabel: v.string(),
              publicKey: v.string(),
            }),
          }),
        ),
      ]),
    ),
    clientSideActions: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({
              type: v.literal('scriptToExecute'),
              scriptToExecute: v.object({
                content: v.string(),
                isUnsafe: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                    ),
                  ),
                ),
                isCode: v.optional(v.boolean()),
                args: v.array(
                  v.object({
                    id: v.string(),
                    value: v.optional(
                      v.union([
                        v.union([
                          v.union([v.union([v.string(), v.number()]), v.boolean()]),
                          v.array(v.union([v.string(), v.null()])),
                        ]),
                        v.null(),
                      ]),
                    ),
                  }),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('redirect'),
              redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('chatwoot'),
              chatwoot: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('googleAnalytics'),
              googleAnalytics: v.partial(
                v.object({
                  trackingId: v.string(),
                  category: v.string(),
                  action: v.string(),
                  label: v.string(),
                  value: v.any(),
                  sendTo: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('wait'),
              wait: v.object({ secondsToWaitFor: v.number() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('setVariable'),
              setVariable: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('streamOpenAiChatCompletion'),
              streamOpenAiChatCompletion: v.object({
                messages: v.array(
                  v.partial(
                    v.object({
                      content: v.string(),
                      role: v.picklist(['system', 'user', 'assistant']),
                    }),
                  ),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('httpRequestToExecute'),
              httpRequestToExecute: v.object({
                url: v.string(),
                headers: v.optional(v.record(v.string(), v.string())),
                body: v.optional(v.any()),
                method: v.optional(
                  v.picklist([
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
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('startPropsToInject'),
              startPropsToInject: v.partial(
                v.object({
                  googleAnalyticsId: v.string(),
                  pixelIds: v.array(v.string()),
                  gtmId: v.string(),
                  customHeadCode: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('pixel'),
              pixel: v.union([
                v.partial(
                  v.object({
                    pixelId: v.string(),
                    isInitSkip: v.boolean(),
                    params: v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                    eventType: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                  }),
                ),
                LeadSchema,
                v.object({
                  pixelId: v.optional(v.string()),
                  isInitSkip: v.optional(v.boolean()),
                  params: v.optional(
                    v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                  ),
                  eventType: v.literal('Custom'),
                  name: v.optional(v.string()),
                }),
              ]),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('stream'),
              stream: v.literal(true),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('codeToExecute'),
              codeToExecute: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('listenForWebhook'),
              room: v.string(),
              token: v.string(),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
          ]),
        ),
        v.description('Actions to execute on the client side'),
      ),
    ),
    logs: v.optional(
      v.pipe(
        v.array(
          v.object({
            status: v.optional(v.string()),
            description: v.string(),
            details: v.optional(v.string()),
            context: v.optional(v.string()),
          }),
        ),
        v.description('Logs that were saved during the last execution'),
      ),
    ),
    dynamicTheme: v.optional(
      v.pipe(
        v.partial(
          v.object({
            hostAvatarUrl: v.string(),
            guestAvatarUrl: v.string(),
            backgroundUrl: v.string(),
          }),
        ),
        v.description(
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        ),
      ),
    ),
    progress: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
        ),
      ),
    ),
  }),
})

export const postV1TemplatesTemplateSlugPreviewStartChatHandler = defineHandler({
  param: v.object({ templateSlug: v.string() }),
  json: v.object({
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
  response: v.object({
    previewWebhookRoom: v.optional(
      v.pipe(
        v.string(),
        v.description('Webhook channel for a preview, independent of its session ID.'),
      ),
    ),
    sessionId: v.pipe(v.string(), v.description('To save and use for /continueChat requests.')),
    typebot: v.object({
      id: v.string(),
      version: v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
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
                v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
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
        }),
      ),
      publishedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
    lastMessageNewFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
        ),
      ),
    ),
    messages: v.array(
      v.intersect([
        v.object({ id: v.string() }),
        v.union([
          v.object({
            type: v.literal('text'),
            content: v.union([
              v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
              v.object({ type: v.literal('markdown'), markdown: v.string() }),
            ]),
          }),
          v.object({
            type: v.literal('image'),
            content: v.partial(
              v.object({
                url: v.string(),
                clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
              }),
            ),
          }),
          v.object({
            type: v.literal('video'),
            content: v.partial(
              v.object({
                url: v.string(),
                id: v.string(),
                type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                height: v.any(),
                aspectRatio: v.string(),
                maxWidth: v.string(),
                queryParamsStr: v.string(),
                areControlsDisplayed: v.boolean(),
                isAutoplayEnabled: v.boolean(),
              }),
            ),
          }),
          v.object({
            type: v.literal('audio'),
            content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
          }),
          v.object({
            type: v.literal('embed'),
            content: v.partial(
              v.object({
                url: v.string(),
                height: v.any(),
                waitForEvent: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    name: v.string(),
                    saveDataInVariableId: v.string(),
                  }),
                ),
              }),
            ),
          }),
          v.object({
            type: v.literal('custom-embed'),
            content: v.object({
              url: v.optional(v.string()),
              waitForEventFunction: v.optional(
                v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              ),
              initFunction: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
            }),
          }),
        ]),
      ]),
    ),
    input: v.optional(
      v.intersect([
        v.union([
          v.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('number input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
                    min: v.any(),
                    max: v.any(),
                    step: v.any(),
                    locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                    style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                    currency: v.string(),
                    unit: v.picklist([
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
                    ]),
                  }),
                ),
              ),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('rating input'),
              options: v.optional(
                v.partial(
                  v.object({
                    variableId: v.string(),
                    buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                    length: v.number(),
                    startsAt: v.any(),
                    labels: v.partial(
                      v.object({ left: v.string(), right: v.string(), button: v.string() }),
                    ),
                    customIcon: v.partial(v.object({ isEnabled: v.boolean(), svg: v.string() })),
                    isOneClickSubmitEnabled: v.boolean(),
                  }),
                ),
              ),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          v.union([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              type: v.literal('choice input'),
              items: v.array(
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        placeholder: v.string(),
                        button: v.string(),
                        clear: v.string(),
                        skip: v.string(),
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
                      }),
                    ),
                    allowedFileTypes: v.partial(
                      v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  pictureSrc: v.optional(v.string()),
                  title: v.optional(v.string()),
                  description: v.optional(v.string()),
                  value: v.optional(v.string()),
                  displayCondition: v.optional(
                    v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        condition: v.partial(
                          v.object({
                            logicalOperator: v.picklist(['OR', 'AND']),
                            comparisons: v.array(
                              v.partial(
                                v.object({
                                  id: v.any(),
                                  variableId: v.any(),
                                  comparisonOperator: v.any(),
                                  value: v.any(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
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
                        isEnabled: v.boolean(),
                        titlesVariableId: v.string(),
                        descriptionsVariableId: v.string(),
                        pictureSrcsVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ]),
        ]),
        v.partial(
          v.object({
            prefilledValue: v.string(),
            runtimeOptions: v.object({
              paymentIntentSecret: v.string(),
              amountLabel: v.string(),
              publicKey: v.string(),
            }),
          }),
        ),
      ]),
    ),
    clientSideActions: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({
              type: v.literal('scriptToExecute'),
              scriptToExecute: v.object({
                content: v.string(),
                isUnsafe: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                    ),
                  ),
                ),
                isCode: v.optional(v.boolean()),
                args: v.array(
                  v.object({
                    id: v.string(),
                    value: v.optional(
                      v.union([
                        v.union([
                          v.union([v.union([v.string(), v.number()]), v.boolean()]),
                          v.array(v.union([v.string(), v.null()])),
                        ]),
                        v.null(),
                      ]),
                    ),
                  }),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('redirect'),
              redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('chatwoot'),
              chatwoot: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('googleAnalytics'),
              googleAnalytics: v.partial(
                v.object({
                  trackingId: v.string(),
                  category: v.string(),
                  action: v.string(),
                  label: v.string(),
                  value: v.any(),
                  sendTo: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('wait'),
              wait: v.object({ secondsToWaitFor: v.number() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('setVariable'),
              setVariable: v.object({
                scriptToExecute: v.object({
                  content: v.string(),
                  isUnsafe: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      ),
                    ),
                  ),
                  isCode: v.optional(v.boolean()),
                  args: v.array(
                    v.object({
                      id: v.string(),
                      value: v.optional(
                        v.union([
                          v.union([
                            v.union([v.union([v.any(), v.any()]), v.boolean()]),
                            v.array(v.union([v.string(), v.null()])),
                          ]),
                          v.null(),
                        ]),
                      ),
                    }),
                  ),
                }),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('streamOpenAiChatCompletion'),
              streamOpenAiChatCompletion: v.object({
                messages: v.array(
                  v.partial(
                    v.object({
                      content: v.string(),
                      role: v.picklist(['system', 'user', 'assistant']),
                    }),
                  ),
                ),
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('httpRequestToExecute'),
              httpRequestToExecute: v.object({
                url: v.string(),
                headers: v.optional(v.record(v.string(), v.string())),
                body: v.optional(v.any()),
                method: v.optional(
                  v.picklist([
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
              }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('startPropsToInject'),
              startPropsToInject: v.partial(
                v.object({
                  googleAnalyticsId: v.string(),
                  pixelIds: v.array(v.string()),
                  gtmId: v.string(),
                  customHeadCode: v.string(),
                }),
              ),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('pixel'),
              pixel: v.union([
                v.partial(
                  v.object({
                    pixelId: v.string(),
                    isInitSkip: v.boolean(),
                    params: v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                    eventType: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                  }),
                ),
                LeadSchema,
                v.object({
                  pixelId: v.optional(v.string()),
                  isInitSkip: v.optional(v.boolean()),
                  params: v.optional(
                    v.array(
                      v.object({
                        id: v.string(),
                        key: v.optional(v.string()),
                        value: v.optional(v.any()),
                      }),
                    ),
                  ),
                  eventType: v.literal('Custom'),
                  name: v.optional(v.string()),
                }),
              ]),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('stream'),
              stream: v.literal(true),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('codeToExecute'),
              codeToExecute: v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
            v.object({
              type: v.literal('listenForWebhook'),
              room: v.string(),
              token: v.string(),
              lastBubbleBlockId: v.optional(v.string()),
              expectsDedicatedReply: v.optional(v.boolean()),
            }),
          ]),
        ),
        v.description('Actions to execute on the client side'),
      ),
    ),
    logs: v.optional(
      v.pipe(
        v.array(
          v.object({
            status: v.optional(v.string()),
            description: v.string(),
            details: v.optional(v.string()),
            context: v.optional(v.string()),
          }),
        ),
        v.description('Logs that were saved during the last execution'),
      ),
    ),
    dynamicTheme: v.optional(
      v.pipe(
        v.partial(
          v.object({
            hostAvatarUrl: v.string(),
            guestAvatarUrl: v.string(),
            backgroundUrl: v.string(),
          }),
        ),
        v.description(
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
        ),
      ),
    ),
    progress: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
        ),
      ),
    ),
  }),
})

export const getV1BillingUsageHandler = defineHandler({
  query: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({
    totalChatsUsed: v.number(),
    resetsAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const getV1BillingInvoicesHandler = defineHandler({
  query: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
    ),
  }),
  response: v.object({
    invoices: v.array(
      v.object({
        id: v.string(),
        url: v.string(),
        amount: v.number(),
        currency: v.string(),
        date: v.union([v.number(), v.null()]),
      }),
    ),
  }),
})

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameHandler = defineHandler({
  param: v.object({
    typebotId: v.string(),
    resultId: v.string(),
    blockId: v.string(),
    fileName: v.string(),
  }),
})

export const getTypebotsTypebotIdWhatsappMediaMediaIdHandler = defineHandler({
  param: v.object({ typebotId: v.string(), mediaId: v.string() }),
})

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaIdHandler = defineHandler({
  param: v.object({ typebotId: v.string(), mediaId: v.string() }),
})

export const postEmailsUnsubscribeHandler = defineHandler({
  query: v.partial(v.object({ email: v.string(), token: v.string() })),
  response: v.object({ message: v.string() }),
})

export const postEmailsUnsubscribeResubscribeHandler = defineHandler({
  query: v.partial(v.object({ email: v.string(), token: v.string() })),
  response: v.object({
    status: v.picklist(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
  }),
})

export const postMockFailHandler = defineHandler({
  response: v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]),
})

export const postMockMirrorBodyHandler = defineHandler({
  response: v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]),
})

export const getS3PrivateRestHandler = defineHandler({ param: v.object({ rest: v.string() }) })

export const postV3GenerateUploadUrlHandler = defineHandler({
  json: v.object({
    sessionId: v.string(),
    blockId: v.string(),
    fileName: v.string(),
    fileType: v.optional(v.string()),
    fileSize: v.optional(v.number()),
  }),
  response: v.object({
    presignedUrl: v.string(),
    formData: v.record(v.string(), v.string()),
    fileType: v.optional(v.string()),
    maxFileSize: v.optional(v.number()),
    fileUrl: v.string(),
  }),
})

export const getCredentialsGoogleSheetsConsentUrlHandler = defineHandler({
  query: v.object({
    redirectUrl: v.optional(v.string()),
    workspaceId: v.string(),
    typebotId: v.optional(v.string()),
    blockId: v.optional(v.string()),
  }),
})

export const getCredentialsGoogleSheetsCallbackHandler = defineHandler({
  query: v.object({ code: v.string(), state: v.string() }),
})

export const postResendWebhookHandler = defineHandler({
  header: v.object({
    'svix-id': v.string(),
    'svix-timestamp': v.string(),
    'svix-signature': v.string(),
  }),
  json: v.string(),
  response: v.object({ message: v.string() }),
})

export const getBlockTypeOauthAuthorizeHandler = defineHandler({
  param: v.object({ blockType: v.string() }),
  query: v.partial(v.object({ clientId: v.string(), state: v.string() })),
})

export const postStripeWebhookHandler = defineHandler({
  header: v.object({ 'stripe-signature': v.string() }),
  json: v.string(),
  response: v.object({ message: v.string() }),
})
