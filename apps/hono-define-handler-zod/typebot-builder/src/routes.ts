import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StartSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('start'),
  label: z.string(),
})

export type Start = z.infer<typeof StartSchema>

export const TextSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('text'),
  content: z
    .object({
      html: z.string().exactOptional(),
      richText: z.array(z.any()).exactOptional(),
      plainText: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type Text = z.infer<typeof TextSchema>

export const ImageSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('image'),
  content: z
    .object({
      url: z.string().exactOptional(),
      clickLink: z
        .object({ url: z.string().exactOptional(), alt: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const VideoSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('video'),
  content: z
    .object({
      url: z.string().exactOptional(),
      id: z.string().exactOptional(),
      type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
      height: z.union([z.string(), z.number()]).exactOptional(),
      aspectRatio: z.string().exactOptional(),
      maxWidth: z.string().exactOptional(),
      queryParamsStr: z.string().exactOptional(),
      areControlsDisplayed: z.boolean().exactOptional(),
      isAutoplayEnabled: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type Video = z.infer<typeof VideoSchema>

export const EmbedSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('embed'),
  content: z
    .object({
      url: z.string().exactOptional(),
      height: z.union([z.string(), z.number()]).exactOptional(),
      waitForEvent: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          saveDataInVariableId: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Embed = z.infer<typeof EmbedSchema>

export const AudioSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('audio'),
  content: z
    .object({ url: z.string().exactOptional(), isAutoplayEnabled: z.boolean().exactOptional() })
    .exactOptional(),
})

export type Audio = z.infer<typeof AudioSchema>

export const TextInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('text input'),
  options: z
    .object({
      labels: z
        .object({ placeholder: z.string().exactOptional(), button: z.string().exactOptional() })
        .exactOptional(),
      variableId: z.string().exactOptional(),
      isLong: z.boolean().exactOptional(),
      inputMode: z
        .enum(['text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'])
        .exactOptional(),
      audioClip: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          saveVariableId: z.string().exactOptional(),
          visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
        })
        .exactOptional(),
      attachments: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          saveVariableId: z.string().exactOptional(),
          visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TextInput = z.infer<typeof TextInputSchema>

export const EmailInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('email input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z
        .object({ placeholder: z.string().exactOptional(), button: z.string().exactOptional() })
        .exactOptional(),
      retryMessageContent: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type EmailInput = z.infer<typeof EmailInputSchema>

export const NumberInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('number input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z
        .object({ placeholder: z.string().exactOptional(), button: z.string().exactOptional() })
        .exactOptional(),
      min: z.union([z.string(), z.number()]).exactOptional(),
      max: z.union([z.string(), z.number()]).exactOptional(),
      step: z.union([z.string(), z.number()]).exactOptional(),
      locale: z
        .string()
        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
        .exactOptional(),
      style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
      currency: z.string().exactOptional(),
      unit: z
        .enum([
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
        ])
        .exactOptional(),
    })
    .exactOptional(),
})

export type NumberInput = z.infer<typeof NumberInputSchema>

export const UrlInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('url input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z
        .object({ placeholder: z.string().exactOptional(), button: z.string().exactOptional() })
        .exactOptional(),
      retryMessageContent: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type UrlInput = z.infer<typeof UrlInputSchema>

export const PhoneNumberInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('phone number input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z
        .object({ placeholder: z.string().exactOptional(), button: z.string().exactOptional() })
        .exactOptional(),
      retryMessageContent: z.string().exactOptional(),
      defaultCountryCode: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PhoneNumberInput = z.infer<typeof PhoneNumberInputSchema>

export const DateInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('date input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z
        .object({
          button: z.string().exactOptional(),
          from: z.string().exactOptional(),
          to: z.string().exactOptional(),
          separator: z
            .string()
            .meta({
              description:
                "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
            })
            .exactOptional(),
        })
        .exactOptional(),
      hasTime: z.boolean().exactOptional(),
      isRange: z.boolean().exactOptional(),
      format: z
        .string()
        .meta({ description: 'Format of the string is based on Unicode Technical Standard #35' })
        .exactOptional(),
      min: z.string().exactOptional(),
      max: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type DateInput = z.infer<typeof DateInputSchema>

export const TimeInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('time input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      labels: z.object({ button: z.string().exactOptional() }).exactOptional(),
      format: z
        .string()
        .meta({ description: 'Format of the string is based on Unicode Technical Standard #35' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TimeInput = z.infer<typeof TimeInputSchema>

export const PaymentInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('payment input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      provider: z.literal('Stripe').exactOptional(),
      labels: z
        .object({ button: z.string().exactOptional(), success: z.string().exactOptional() })
        .exactOptional(),
      additionalInformation: z
        .object({
          description: z.string().exactOptional(),
          name: z.string().exactOptional(),
          email: z.string().exactOptional(),
          phoneNumber: z.string().exactOptional(),
          address: z
            .object({
              country: z.string().exactOptional(),
              line1: z.string().exactOptional(),
              line2: z.string().exactOptional(),
              state: z.string().exactOptional(),
              city: z.string().exactOptional(),
              postalCode: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      credentialsId: z.string().exactOptional(),
      currency: z.string().exactOptional(),
      amount: z.string().exactOptional(),
      retryMessageContent: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PaymentInput = z.infer<typeof PaymentInputSchema>

export const RatingInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('rating input'),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      buttonType: z.union([z.literal('Icons'), z.literal('Numbers')]).exactOptional(),
      length: z.number().exactOptional(),
      startsAt: z.union([z.string(), z.number()]).exactOptional(),
      labels: z
        .object({
          left: z.string().exactOptional(),
          right: z.string().exactOptional(),
          button: z.string().exactOptional(),
        })
        .exactOptional(),
      customIcon: z
        .object({ isEnabled: z.boolean().exactOptional(), svg: z.string().exactOptional() })
        .exactOptional(),
      isOneClickSubmitEnabled: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type RatingInput = z.infer<typeof RatingInputSchema>

export const CardsSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('cards'),
  items: z.array(
    z.object({
      id: z.string(),
      outgoingEdgeId: z.string().exactOptional(),
      options: z
        .object({
          displayCondition: z
            .object({
              isEnabled: z.boolean().exactOptional(),
              condition: z
                .object({
                  logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                  comparisons: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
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
                    )
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          internalValue: z.union([z.string(), z.null()]).exactOptional(),
        })
        .exactOptional(),
      imageUrl: z.union([z.string(), z.null()]).exactOptional(),
      title: z.union([z.string(), z.null()]).exactOptional(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      paths: z
        .array(
          z.object({
            id: z.string(),
            text: z.string().exactOptional(),
            outgoingEdgeId: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ),
  options: z
    .object({
      variableId: z.string().exactOptional(),
      saveResponseMapping: z
        .array(
          z.object({
            field: z
              .enum(['Image URL', 'Title', 'Description', 'Button', 'Internal Value'])
              .exactOptional(),
            variableId: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type Cards = z.infer<typeof CardsSchema>

export const ChoiceInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('choice input'),
  items: z.array(
    z.object({
      id: z.string(),
      outgoingEdgeId: z.string().exactOptional(),
      content: z.string().exactOptional(),
      value: z.string().exactOptional(),
      displayCondition: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          condition: z
            .object({
              logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
              comparisons: z
                .array(
                  z.object({
                    id: z.string(),
                    variableId: z.string().exactOptional(),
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
                )
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
})

export type ChoiceInput = z.infer<typeof ChoiceInputSchema>

export const FileInputSchema = z.object({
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
          placeholder: z.string().exactOptional(),
          button: z.string().exactOptional(),
          clear: z.string().exactOptional(),
          skip: z.string().exactOptional(),
          success: z
            .object({ single: z.string().exactOptional(), multiple: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      allowedFileTypes: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          types: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      capture: z.enum(['environment', 'user']).exactOptional(),
      visibility: z.enum(['Auto', 'Public', 'Private']).exactOptional(),
    })
    .exactOptional(),
})

export type FileInput = z.infer<typeof FileInputSchema>

export const PictureChoiceInputSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('picture choice input'),
  items: z.array(
    z.object({
      id: z.string(),
      outgoingEdgeId: z.string().exactOptional(),
      pictureSrc: z.string().exactOptional(),
      title: z.string().exactOptional(),
      description: z.string().exactOptional(),
      value: z.string().exactOptional(),
      displayCondition: z
        .object({
          isEnabled: z.boolean().exactOptional(),
          condition: z
            .object({
              logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
              comparisons: z
                .array(
                  z.object({
                    id: z.string(),
                    variableId: z.string().exactOptional(),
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
                )
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
          isEnabled: z.boolean().exactOptional(),
          titlesVariableId: z.string().exactOptional(),
          descriptionsVariableId: z.string().exactOptional(),
          pictureSrcsVariableId: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type PictureChoiceInput = z.infer<typeof PictureChoiceInputSchema>

export const CodeSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Code'),
  options: z
    .object({
      name: z.string().exactOptional(),
      content: z.string().exactOptional(),
      isExecutedOnClient: z.boolean().exactOptional(),
      shouldExecuteInParentContext: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type Code = z.infer<typeof CodeSchema>

export const RedirectSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Redirect'),
  options: z
    .object({ url: z.string().exactOptional(), isNewTab: z.boolean().exactOptional() })
    .exactOptional(),
})

export type Redirect = z.infer<typeof RedirectSchema>

export const CustomSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  expressionToEvaluate: z.string().exactOptional(),
  isCode: z.boolean().exactOptional(),
  expressionDescription: z.string().exactOptional(),
  saveErrorInVariableId: z.string().exactOptional(),
  type: z.literal('Custom'),
})

export type Custom = z.infer<typeof CustomSchema>

export const NowSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: z.string().exactOptional(),
})

export type Now = z.infer<typeof NowSchema>

export const TodaySchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type Today = z.infer<typeof TodaySchema>

export const MapItemWithSameIndexSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.literal('Map item with same index'),
  mapListItemParams: z
    .object({
      baseItemVariableId: z.string().exactOptional(),
      baseListVariableId: z.string().exactOptional(),
      targetListVariableId: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type MapItemWithSameIndex = z.infer<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.literal('Append value(s)'),
  item: z.string().exactOptional(),
})

export type AppendValues = z.infer<typeof AppendValuesSchema>

export const PopSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum(['Pop', 'Shift']),
  saveItemInVariableId: z.string().exactOptional(),
})

export type Pop = z.infer<typeof PopSchema>

export const SetVariableSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Set variable'),
  options: z
    .union([
      z.object({
        variableId: z.string().exactOptional(),
        isExecutedOnClient: z.boolean().exactOptional(),
        expressionToEvaluate: z.string().exactOptional(),
        isCode: z.boolean().exactOptional(),
        expressionDescription: z.string().exactOptional(),
        saveErrorInVariableId: z.string().exactOptional(),
        type: z.any().exactOptional(),
      }),
      CustomSchema,
      NowSchema,
      TodaySchema,
      MapItemWithSameIndexSchema,
      AppendValuesSchema,
      PopSchema,
    ])
    .exactOptional(),
})

export type SetVariable = z.infer<typeof SetVariableSchema>

export const TypebotLinkSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Typebot link'),
  options: z
    .object({
      typebotId: z.string().exactOptional(),
      groupId: z.string().exactOptional(),
      mergeResults: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type TypebotLink = z.infer<typeof TypebotLinkSchema>

export const WaitSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Wait'),
  options: z
    .object({
      secondsToWaitFor: z.string().exactOptional(),
      shouldPause: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type Wait = z.infer<typeof WaitSchema>

export const JumpSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Jump'),
  options: z
    .object({ groupId: z.string().exactOptional(), blockId: z.string().exactOptional() })
    .exactOptional(),
})

export type Jump = z.infer<typeof JumpSchema>

export const ReturnSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Return'),
})

export type Return = z.infer<typeof ReturnSchema>

export const ConditionSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Condition'),
  items: z.array(
    z.object({
      id: z.string(),
      outgoingEdgeId: z.string().exactOptional(),
      content: z
        .object({
          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
          comparisons: z
            .array(
              z.object({
                id: z.string(),
                variableId: z.string().exactOptional(),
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
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  ),
  options: z.any().exactOptional(),
})

export type Condition = z.infer<typeof ConditionSchema>

export const AbTestSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('AB test'),
  items: z.tuple([
    z.object({ id: z.string(), outgoingEdgeId: z.string().exactOptional(), path: z.literal('a') }),
    z.object({ id: z.string(), outgoingEdgeId: z.string().exactOptional(), path: z.literal('b') }),
  ]),
  options: z.object({ aPercent: z.number().min(0).max(100).exactOptional() }).exactOptional(),
})

export type AbTest = z.infer<typeof AbTestSchema>

export const WebhookSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('webhook'),
  options: z
    .object({
      responseVariableMapping: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            bodyPath: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const ChatwootSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Chatwoot'),
  options: z
    .object({
      task: z.enum(['Show widget', 'Close widget']).exactOptional(),
      baseUrl: z.string().exactOptional(),
      websiteToken: z.string().exactOptional(),
      user: z
        .object({
          id: z.string().exactOptional(),
          email: z.string().exactOptional(),
          name: z.string().exactOptional(),
          avatarUrl: z.string().exactOptional(),
          phoneNumber: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Chatwoot = z.infer<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Google Analytics'),
  options: z
    .object({
      trackingId: z.string().exactOptional(),
      category: z.string().exactOptional(),
      action: z.string().exactOptional(),
      label: z.string().exactOptional(),
      value: z.union([z.string(), z.number()]).exactOptional(),
      sendTo: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type GoogleAnalytics = z.infer<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = z.object({
  task: z.literal('Create chat completion'),
  model: z.string().exactOptional(),
  messages: z
    .array(
      z.union([
        z.object({
          id: z.string(),
          role: z.enum(['system', 'user', 'assistant']).exactOptional(),
          content: z.string().exactOptional(),
          name: z.string().exactOptional(),
        }),
        z.object({
          id: z.string(),
          role: z.literal('Messages sequence ✨'),
          content: z
            .object({
              assistantMessagesVariableId: z.string().exactOptional(),
              userMessagesVariableId: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          id: z.string(),
          role: z.literal('Dialogue'),
          dialogueVariableId: z.string().exactOptional(),
          startsBy: z.enum(['user', 'assistant']).exactOptional(),
        }),
      ]),
    )
    .exactOptional(),
  advancedSettings: z
    .object({ temperature: z.union([z.string(), z.number()]).exactOptional() })
    .exactOptional(),
  responseMapping: z
    .array(
      z.object({
        id: z.string(),
        valueToExtract: z.enum([
          'Message content',
          'Total tokens',
          'Prompt tokens',
          'Completion tokens',
        ]),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  credentialsId: z.string().exactOptional(),
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
})

export type CreateChatCompletion = z.infer<typeof CreateChatCompletionSchema>

export const CreateImageSchema = z.object({
  task: z.literal('Create image'),
  prompt: z.string().exactOptional(),
  advancedOptions: z.object({ size: z.enum(['256x256', '512x512', '1024x1024']).exactOptional() }),
  responseMapping: z.array(
    z.object({
      id: z.string(),
      valueToExtract: z.literal('Image URL'),
      variableId: z.string().exactOptional(),
    }),
  ),
  credentialsId: z.string().exactOptional(),
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
})

export type CreateImage = z.infer<typeof CreateImageSchema>

export const CreateSpeechSchema = z.object({
  credentialsId: z.string().exactOptional(),
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
  task: z.literal('Create speech'),
  model: z.string().exactOptional(),
  input: z.string().exactOptional(),
  voice: z.enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']).exactOptional(),
  saveUrlInVariableId: z.string().exactOptional(),
})

export type CreateSpeech = z.infer<typeof CreateSpeechSchema>

export const OpenaiSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('OpenAI'),
  options: z
    .union([
      z.object({
        task: z.any().exactOptional(),
        credentialsId: z.string().exactOptional(),
        baseUrl: z.string().exactOptional(),
        apiVersion: z.string().exactOptional(),
      }),
      CreateChatCompletionSchema,
      CreateImageSchema,
      CreateSpeechSchema,
    ])
    .exactOptional(),
})

export type Openai = z.infer<typeof OpenaiSchema>

export const EmailSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Email'),
  options: z
    .object({
      credentialsId: z.string().exactOptional(),
      isCustomBody: z.boolean().exactOptional(),
      isBodyCode: z.boolean().exactOptional(),
      recipients: z.array(z.string()).exactOptional(),
      subject: z.string().exactOptional(),
      body: z.string().exactOptional(),
      replyTo: z.string().exactOptional(),
      cc: z.array(z.string()).exactOptional(),
      bcc: z.array(z.string()).exactOptional(),
      attachmentsVariableId: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type Email = z.infer<typeof EmailSchema>

export const LeadSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Lead = z.infer<typeof LeadSchema>

export const PixelSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Pixel'),
  options: z
    .union([
      z.object({
        pixelId: z.string().exactOptional(),
        isInitSkip: z.boolean().exactOptional(),
        params: z
          .array(
            z.object({
              id: z.string(),
              key: z.string().exactOptional(),
              value: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
        eventType: z.any().exactOptional(),
      }),
      LeadSchema,
      z.object({
        pixelId: z.string().exactOptional(),
        isInitSkip: z.boolean().exactOptional(),
        params: z
          .array(
            z.object({
              id: z.string(),
              key: z.string().exactOptional(),
              value: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
        eventType: z.literal('Custom'),
        name: z.string().exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Pixel = z.infer<typeof PixelSchema>

export const GetDataFromSheetSchema = z.object({
  credentialsId: z.string().exactOptional(),
  sheetId: z.string().exactOptional(),
  spreadsheetId: z.string().exactOptional(),
  action: z.literal('Get data from sheet'),
  filter: z
    .object({
      comparisons: z
        .array(
          z.object({
            id: z.string(),
            column: z.string().exactOptional(),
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
        )
        .exactOptional(),
      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
    })
    .exactOptional(),
  cellsToExtract: z
    .array(
      z.object({
        column: z.string().exactOptional(),
        id: z.string(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  totalRowsToExtract: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
})

export type GetDataFromSheet = z.infer<typeof GetDataFromSheetSchema>

export const InsertARowSchema = z.object({
  credentialsId: z.string().exactOptional(),
  sheetId: z.string().exactOptional(),
  spreadsheetId: z.string().exactOptional(),
  action: z.literal('Insert a row'),
  cellsToInsert: z
    .array(
      z.object({
        column: z.string().exactOptional(),
        value: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .exactOptional(),
})

export type InsertARow = z.infer<typeof InsertARowSchema>

export const UpdateARowSchema = z.object({
  credentialsId: z.string().exactOptional(),
  sheetId: z.string().exactOptional(),
  spreadsheetId: z.string().exactOptional(),
  action: z.literal('Update a row'),
  cellsToUpsert: z
    .array(
      z.object({
        column: z.string().exactOptional(),
        value: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .exactOptional(),
  filter: z
    .object({
      comparisons: z
        .array(
          z.object({
            id: z.string(),
            column: z.string().exactOptional(),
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
        )
        .exactOptional(),
      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
    })
    .exactOptional(),
})

export type UpdateARow = z.infer<typeof UpdateARowSchema>

export const GoogleSheetsSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Google Sheets'),
  options: z
    .union([
      GetDataFromSheetSchema,
      InsertARowSchema,
      UpdateARowSchema,
      z.object({
        credentialsId: z.string().exactOptional(),
        sheetId: z.string().exactOptional(),
        spreadsheetId: z.string().exactOptional(),
        action: z.any().exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type GoogleSheets = z.infer<typeof GoogleSheetsSchema>

export const MakeComSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Make.com'),
  options: z
    .object({
      variablesForTest: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            value: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      responseVariableMapping: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            bodyPath: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      isCustomBody: z.boolean().exactOptional(),
      isExecutedOnClient: z.boolean().exactOptional(),
      webhook: z
        .object({
          queryParams: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          headers: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          method: z
            .enum(['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'])
            .exactOptional(),
          url: z.string().exactOptional(),
          body: z.string().exactOptional(),
        })
        .exactOptional(),
      timeout: z.number().min(1).max(120).exactOptional(),
      proxyCredentialsId: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type MakeCom = z.infer<typeof MakeComSchema>

export const PabblySchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Pabbly'),
  options: z
    .object({
      variablesForTest: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            value: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      responseVariableMapping: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            bodyPath: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      isCustomBody: z.boolean().exactOptional(),
      isExecutedOnClient: z.boolean().exactOptional(),
      webhook: z
        .object({
          queryParams: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          headers: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          method: z
            .enum(['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'])
            .exactOptional(),
          url: z.string().exactOptional(),
          body: z.string().exactOptional(),
        })
        .exactOptional(),
      timeout: z.number().min(1).max(120).exactOptional(),
      proxyCredentialsId: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type Pabbly = z.infer<typeof PabblySchema>

export const ZapierSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('Zapier'),
  options: z
    .object({
      variablesForTest: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            value: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      responseVariableMapping: z
        .array(
          z.object({
            id: z.string(),
            variableId: z.string().exactOptional(),
            bodyPath: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      isCustomBody: z.boolean().exactOptional(),
      isExecutedOnClient: z.boolean().exactOptional(),
      webhook: z
        .object({
          queryParams: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          headers: z
            .array(
              z.object({
                id: z.string(),
                key: z.string().exactOptional(),
                value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          method: z
            .enum(['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'])
            .exactOptional(),
          url: z.string().exactOptional(),
          body: z.string().exactOptional(),
        })
        .exactOptional(),
      timeout: z.number().min(1).max(120).exactOptional(),
      proxyCredentialsId: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type Zapier = z.infer<typeof ZapierSchema>

export const AskAssistantSchema = z.object({
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
  credentialsId: z.string().exactOptional(),
  action: z.literal('Ask Assistant'),
  assistantId: z.string().exactOptional(),
  threadVariableId: z.string().exactOptional(),
  message: z.string().exactOptional(),
  functions: z
    .array(z.object({ name: z.string().exactOptional(), code: z.string().exactOptional() }))
    .exactOptional(),
  additionalInstructions: z.string().exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.enum(['Message', 'Thread ID']).exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  threadId: z.string().exactOptional(),
})

export type AskAssistant = z.infer<typeof AskAssistantSchema>

export const AskModelSchema = z.object({
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
  credentialsId: z.string().exactOptional(),
  action: z.literal('Ask Model'),
  model: z.string().exactOptional(),
  message: z.string().exactOptional(),
  instructions: z.string().exactOptional(),
  responseIdVariableId: z.string().exactOptional(),
  fileSearchVectorStoreIds: z.array(z.string()).exactOptional(),
  fileSearchMaxNumResults: z.union([z.string(), z.number()]).exactOptional(),
  fileSearchScoreThreshold: z.union([z.string(), z.number()]).exactOptional(),
  webSearchEnabled: z.boolean().exactOptional(),
  codeInterpreterEnabled: z.boolean().exactOptional(),
  functions: z
    .array(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        parameters: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('string'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                required: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('number'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                required: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('boolean'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                required: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('enum'),
                values: z.array(z.string()).exactOptional(),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                required: z.boolean().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        code: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  temperature: z.union([z.string(), z.number()]).exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.enum(['Message', 'Response ID']).exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AskModel = z.infer<typeof AskModelSchema>

export const GenerateVariablesSchema = z.object({
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
  credentialsId: z.string().exactOptional(),
  action: z.literal('Generate variables'),
  model: z.string().exactOptional(),
  prompt: z.string().exactOptional(),
  variablesToExtract: z
    .array(
      z.union([
        z.object({ type: z.any().exactOptional() }),
        z.object({
          type: z.literal('string'),
          variableId: z.string().exactOptional(),
          description: z.string().exactOptional(),
          isRequired: z.boolean().exactOptional(),
        }),
        z.object({
          type: z.literal('number'),
          variableId: z.string().exactOptional(),
          description: z.string().exactOptional(),
          isRequired: z.boolean().exactOptional(),
        }),
        z.object({
          type: z.literal('boolean'),
          variableId: z.string().exactOptional(),
          description: z.string().exactOptional(),
          isRequired: z.boolean().exactOptional(),
        }),
        z.object({
          type: z.literal('array'),
          variableId: z.string().exactOptional(),
          description: z.string().exactOptional(),
          isRequired: z.boolean().exactOptional(),
        }),
        z.object({
          type: z.literal('enum'),
          values: z.array(z.string()).exactOptional(),
          variableId: z.string().exactOptional(),
          description: z.string().exactOptional(),
          isRequired: z.boolean().exactOptional(),
        }),
      ]),
    )
    .exactOptional(),
})

export type GenerateVariables = z.infer<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = z.object({
  baseUrl: z.string().exactOptional(),
  apiVersion: z.string().exactOptional(),
  credentialsId: z.string().exactOptional(),
  action: z.literal('Create transcription'),
  url: z.string().exactOptional(),
  model: z.string().exactOptional(),
  prompt: z.string().exactOptional(),
  transcriptionVariableId: z.string().exactOptional(),
})

export type CreateTranscription = z.infer<typeof CreateTranscriptionSchema>

export const BookEventSchema = z.object({
  baseUrl: z.string().exactOptional(),
  credentialsId: z.string().exactOptional(),
  action: z.literal('Book event'),
  link: z.string().exactOptional(),
  layout: z.enum(['Month', 'Weekly', 'Columns']).exactOptional(),
  name: z.string().exactOptional(),
  email: z.string().exactOptional(),
  additionalNotes: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  anyPrefilledInformations: z
    .array(z.object({ questionId: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  saveBookedDateInVariableId: z.string().exactOptional(),
})

export type BookEvent = z.infer<typeof BookEventSchema>

export const CalComSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('cal-com'),
  options: z
    .union([
      z.object({
        baseUrl: z.string().exactOptional(),
        credentialsId: z.string().exactOptional(),
        action: z.any().exactOptional(),
      }),
      BookEventSchema,
    ])
    .exactOptional(),
})

export type CalCom = z.infer<typeof CalComSchema>

export const SendMessageSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Send Message'),
  botId: z.string().exactOptional(),
  threadId: z.string().exactOptional(),
  message: z.string().exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.enum(['Message', 'Thread ID']).exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SendMessage = z.infer<typeof SendMessageSchema>

export const ChatNodeSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('chat-node'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      SendMessageSchema,
    ])
    .exactOptional(),
})

export type ChatNode = z.infer<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Generate a QR Code'),
  data: z.string().exactOptional(),
  saveUrlInVariableId: z.string().exactOptional(),
})

export type GenerateAQrCode = z.infer<typeof GenerateAQrCodeSchema>

export const QrCodeSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('qr-code'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      GenerateAQrCodeSchema,
    ])
    .exactOptional(),
})

export type QrCode = z.infer<typeof QrCodeSchema>

export const CreateChatMessageSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Create Chat Message'),
  query: z.string().exactOptional(),
  conversationVariableId: z.string().exactOptional(),
  user: z.string().exactOptional(),
  inputs: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z
          .enum([
            'Answer',
            'Total Tokens',
            'Message content',
            'Total tokens',
            'Prompt tokens',
            'Completion tokens',
          ])
          .exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type CreateChatMessage = z.infer<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Query Knowledge Base'),
  datasetId: z.string().exactOptional(),
  query: z.string().exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.literal('Retrieved chunks').exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type QueryKnowledgeBase = z.infer<typeof QueryKnowledgeBaseSchema>

export const DifyAiSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('dify-ai'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      CreateChatMessageSchema,
      QueryKnowledgeBaseSchema,
    ])
    .exactOptional(),
})

export type DifyAi = z.infer<typeof DifyAiSchema>

export const MistralSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('mistral'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Generate variables'),
        model: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        variablesToExtract: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('string'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('number'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('boolean'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('array'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('enum'),
                values: z.array(z.string()).exactOptional(),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Mistral = z.infer<typeof MistralSchema>

export const ConvertTextToSpeechSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Convert text to speech'),
  text: z.string().exactOptional(),
  voiceId: z.string().exactOptional(),
  modelId: z.string().exactOptional(),
  saveUrlInVariableId: z.string().exactOptional(),
})

export type ConvertTextToSpeech = z.infer<typeof ConvertTextToSpeechSchema>

export const ElevenlabsSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('elevenlabs'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      ConvertTextToSpeechSchema,
    ])
    .exactOptional(),
})

export type Elevenlabs = z.infer<typeof ElevenlabsSchema>

export const AnthropicSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('anthropic'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create Chat Message'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        systemMessage: z.string().exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        maxTokens: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z.literal('Message content').exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Generate variables'),
        model: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        variablesToExtract: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('string'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('number'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('boolean'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('array'),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
              z.object({
                type: z.literal('enum'),
                values: z.array(z.string()).exactOptional(),
                variableId: z.string().exactOptional(),
                description: z.string().exactOptional(),
                isRequired: z.boolean().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Anthropic = z.infer<typeof AnthropicSchema>

export const TogetherAiSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('together-ai'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type TogetherAi = z.infer<typeof TogetherAiSchema>

export const OpenRouterSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('open-router'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type OpenRouter = z.infer<typeof OpenRouterSchema>

export const SearchRecordsSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Search Records'),
  tableId: z.string().exactOptional(),
  viewId: z.string().exactOptional(),
  returnType: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
  filter: z
    .object({
      comparisons: z.array(
        z.object({
          input: z.string().exactOptional(),
          operator: z
            .enum([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ])
            .exactOptional(),
          value: z.string().exactOptional(),
        }),
      ),
      joiner: z.enum(['AND', 'OR']).exactOptional(),
    })
    .exactOptional(),
  responseMapping: z
    .array(
      z.object({ fieldName: z.string().exactOptional(), variableId: z.string().exactOptional() }),
    )
    .exactOptional(),
})

export type SearchRecords = z.infer<typeof SearchRecordsSchema>

export const CreateRecordSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Create Record'),
  tableId: z.string().exactOptional(),
  fields: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type CreateRecord = z.infer<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Update Existing Record'),
  tableId: z.string().exactOptional(),
  viewId: z.string().exactOptional(),
  filter: z
    .object({
      comparisons: z.array(
        z.object({
          input: z.string().exactOptional(),
          operator: z
            .enum([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ])
            .exactOptional(),
          value: z.string().exactOptional(),
        }),
      ),
      joiner: z.enum(['AND', 'OR']).exactOptional(),
    })
    .exactOptional(),
  updates: z
    .array(z.object({ fieldName: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type UpdateExistingRecord = z.infer<typeof UpdateExistingRecordSchema>

export const NocodbSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('nocodb'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      SearchRecordsSchema,
      CreateRecordSchema,
      UpdateExistingRecordSchema,
    ])
    .exactOptional(),
})

export type Nocodb = z.infer<typeof NocodbSchema>

export const AliasSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Alias'),
  userId: z.string().exactOptional(),
  previousId: z.string().exactOptional(),
})

export type Alias = z.infer<typeof AliasSchema>

export const IdentifyUserSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Identify User'),
  userId: z.string().exactOptional(),
  email: z.string().exactOptional(),
  traits: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type IdentifyUser = z.infer<typeof IdentifyUserSchema>

export const PageSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Page'),
  userId: z.string().exactOptional(),
  name: z.string().exactOptional(),
  category: z.string().exactOptional(),
  properties: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type Page = z.infer<typeof PageSchema>

export const TrackSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Track'),
  eventName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  properties: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type Track = z.infer<typeof TrackSchema>

export const SegmentSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('segment'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      AliasSchema,
      IdentifyUserSchema,
      PageSchema,
      TrackSchema,
    ])
    .exactOptional(),
})

export type Segment = z.infer<typeof SegmentSchema>

export const GroqSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('groq'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Groq = z.infer<typeof GroqSchema>

export const OpenWebWidgetSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Open Web Widget'),
  userId: z.string().exactOptional(),
  name: z.string().exactOptional(),
  email: z.string().exactOptional(),
  webWidgetKey: z.string().exactOptional(),
})

export type OpenWebWidget = z.infer<typeof OpenWebWidgetSchema>

export const ZendeskSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('zendesk'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      OpenWebWidgetSchema,
    ])
    .exactOptional(),
})

export type Zendesk = z.infer<typeof ZendeskSchema>

export const CaptureSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Capture'),
  isAnonymous: z.boolean().exactOptional(),
  distinctId: z.string().exactOptional(),
  event: z.string().exactOptional(),
  properties: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  personProperties: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  groups: z
    .array(z.object({ type: z.string().exactOptional(), key: z.string().exactOptional() }))
    .exactOptional(),
})

export type Capture = z.infer<typeof CaptureSchema>

export const IdentifyGroupSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Identify Group'),
  distinctId: z.string().exactOptional(),
  groupType: z.string().exactOptional(),
  groupKey: z.string().exactOptional(),
  properties: z
    .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
})

export type IdentifyGroup = z.infer<typeof IdentifyGroupSchema>

export const PosthogSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('posthog'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      CaptureSchema,
      IdentifyGroupSchema,
    ])
    .exactOptional(),
})

export type Posthog = z.infer<typeof PosthogSchema>

export const PerplexitySchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('perplexity'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Perplexity = z.infer<typeof PerplexitySchema>

export const DeepseekSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('deepseek'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Create chat completion'),
        model: z.string().exactOptional(),
        messages: z
          .array(
            z.union([
              z.object({ role: z.any().exactOptional() }),
              z.object({ role: z.literal('system'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('user'), content: z.string().exactOptional() }),
              z.object({ role: z.literal('assistant'), content: z.string().exactOptional() }),
              z.object({
                role: z.literal('Dialogue'),
                dialogueVariableId: z.string().exactOptional(),
                startsBy: z.enum(['user', 'assistant']).exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        tools: z
          .array(
            z.union([
              z.object({ type: z.any().exactOptional() }),
              z.object({
                type: z.literal('function'),
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                parameters: z
                  .array(
                    z.union([
                      z.object({ type: z.any().exactOptional() }),
                      z.object({
                        type: z.literal('string'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('number'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('boolean'),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                      z.object({
                        type: z.literal('enum'),
                        values: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        required: z.boolean().exactOptional(),
                      }),
                    ]),
                  )
                  .exactOptional(),
                code: z.string().exactOptional(),
              }),
            ]),
          )
          .exactOptional(),
        temperature: z.union([z.string(), z.number()]).exactOptional(),
        responseMapping: z
          .array(
            z.object({
              item: z
                .enum(['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'])
                .exactOptional(),
              variableId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Deepseek = z.infer<typeof DeepseekSchema>

export const EmployeeIdSchema = z.object({
  type: z.literal('Employee ID'),
  employeeId: z.string().exactOptional(),
})

export type EmployeeId = z.infer<typeof EmployeeIdSchema>

export const GetUsersSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Get Users'),
  filter: z
    .union([
      z.object({ type: z.any().exactOptional() }),
      z.object({ type: z.literal('User ID'), userId: z.string().exactOptional() }),
      EmployeeIdSchema,
    ])
    .exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z
          .enum([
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
          ])
          .exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type GetUsers = z.infer<typeof GetUsersSchema>

export const SendFeedEventSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Send Feed Event'),
  categoryId: z.string().exactOptional(),
  ribbonColor: z.string().exactOptional(),
  sections: z
    .array(
      z.union([
        z.object({ type: z.any().exactOptional() }),
        z.object({
          type: z.literal('Header'),
          title: z.string().exactOptional(),
          iconUrl: z.string().exactOptional(),
        }),
        z.object({ type: z.literal('Text'), value: z.string().exactOptional() }),
        z.object({
          type: z.literal('Labelled Text'),
          label: z.string().exactOptional(),
          value: z.string().exactOptional(),
          iconUrl: z.string().exactOptional(),
        }),
        z.object({
          type: z.literal('Image'),
          imageUrl: z.string().exactOptional(),
          fitImage: z.boolean().exactOptional(),
          width: z.union([z.string(), z.number()]).exactOptional(),
          height: z.union([z.string(), z.number()]).exactOptional(),
        }),
        z.object({
          type: z.literal('Image gallery'),
          imageUrls: z.array(z.string()).exactOptional(),
        }),
        z.object({ type: z.literal('YouTube'), link: z.string().exactOptional() }),
        z.object({
          type: z.literal('Link'),
          url: z.string().exactOptional(),
          title: z.string().exactOptional(),
          description: z.string().exactOptional(),
          imageUrl: z.string().exactOptional(),
          imagePlacement: z.enum(['left', 'right', 'top']).exactOptional(),
        }),
        z.object({
          type: z.literal('Buttons'),
          buttons: z
            .array(
              z.object({
                clientAction: z.union([
                  z.object({ type: z.any().exactOptional() }),
                  z.object({ type: z.literal('Open Link'), url: z.string().exactOptional() }),
                  z.object({ type: z.literal('Open Webview'), url: z.string().exactOptional() }),
                ]),
                label: z.string().exactOptional(),
                iconUrl: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
        z.object({ type: z.literal('Attachment'), url: z.string().exactOptional() }),
        z.object({
          type: z.literal('Event'),
          title: z.string().exactOptional(),
          description: z.string().exactOptional(),
          start: z.string().exactOptional(),
          end: z.string().exactOptional(),
          allDay: z.boolean().exactOptional(),
        }),
        z.object({
          type: z.literal('Horizontal Bar Chart'),
          total: z.union([z.string(), z.number()]).exactOptional(),
          data: z
            .array(
              z.object({
                name: z.string().exactOptional(),
                value: z.union([z.string(), z.number()]).exactOptional(),
                label: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ]),
    )
    .exactOptional(),
  allowComments: z.boolean().exactOptional(),
  allowReactions: z.boolean().exactOptional(),
  userIds: z.array(z.string()).exactOptional(),
  groupIds: z.array(z.string()).exactOptional(),
  pushNotification: z
    .object({ title: z.string().exactOptional(), text: z.string().exactOptional() })
    .exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.literal('Event ID').exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SendFeedEvent = z.infer<typeof SendFeedEventSchema>

export const SendChatMessageSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Send Chat Message'),
  userIds: z.string().exactOptional(),
  message: z.string().exactOptional(),
  unfurlLinks: z.boolean().exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.enum(['Sent count', 'Failed user IDs']).exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SendChatMessage = z.infer<typeof SendChatMessageSchema>

export const BlinkSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('blink'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      GetUsersSchema,
      SendFeedEventSchema,
      SendChatMessageSchema,
      z.object({
        credentialsId: z.string().exactOptional(),
        action: z.literal('Redirect'),
        url: z.string().exactOptional(),
      }),
    ])
    .exactOptional(),
})

export type Blink = z.infer<typeof BlinkSchema>

export const SendEmailSchema = z.object({
  credentialsId: z.string().exactOptional(),
  action: z.literal('Send email'),
  to: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  body: z.string().exactOptional(),
  attachments: z.string().exactOptional(),
  label: z.string().exactOptional(),
  from: z.string().exactOptional(),
  threadId: z.string().exactOptional(),
  replyTo: z.string().exactOptional(),
  responseMapping: z
    .array(
      z.object({
        item: z.literal('Thread ID').exactOptional(),
        variableId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SendEmail = z.infer<typeof SendEmailSchema>

export const GmailSchema = z.object({
  id: z.string(),
  outgoingEdgeId: z.string().exactOptional(),
  type: z.literal('gmail'),
  options: z
    .union([
      z.object({ credentialsId: z.string().exactOptional(), action: z.any().exactOptional() }),
      SendEmailSchema,
    ])
    .exactOptional(),
})

export type Gmail = z.infer<typeof GmailSchema>

export const GoogleSchema = z.object({
  type: z.literal('Google'),
  family: z.string().exactOptional(),
})

export type Google = z.infer<typeof GoogleSchema>

export const V6Schema = z.object({
  version: z.enum(['6', '6.1']),
  id: z.string(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                    messages: z
                      .array(z.union([z.any(), z.any(), z.any(), z.any(), z.any()]))
                      .exactOptional(),
                    tools: z.array(z.union([z.any(), z.any()])).exactOptional(),
                    temperature: z.union([z.string(), z.number()]).exactOptional(),
                    responseMapping: z
                      .array(
                        z.object({
                          item: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  icon: z.union([z.string(), z.null()]),
  folderId: z.union([z.string(), z.null()]),
  publicId: z.union([z.string(), z.null()]),
  customDomain: z.union([z.string(), z.null()]),
  workspaceId: z.string().min(1),
  resultsTablePreferences: z.union([
    z.object({
      columnsOrder: z.array(z.string()),
      columnsVisibility: z.record(z.string(), z.boolean()),
      columnsWidth: z.record(z.string(), z.number()),
    }),
    z.null(),
  ]),
  isArchived: z.boolean(),
  isClosed: z.boolean(),
  whatsAppCredentialsId: z.union([z.string(), z.null()]),
  riskLevel: z.union([z.number(), z.null()]),
  spaceId: z.union([z.string(), z.null()]),
})

export type V6 = z.infer<typeof V6Schema>

export const V61Schema = z.object({
  version: z.enum(['6', '6.1']),
  id: z.string(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                    messages: z
                      .array(z.union([z.any(), z.any(), z.any(), z.any(), z.any()]))
                      .exactOptional(),
                    tools: z.array(z.union([z.any(), z.any()])).exactOptional(),
                    temperature: z.union([z.string(), z.number()]).exactOptional(),
                    responseMapping: z
                      .array(
                        z.object({
                          item: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  icon: z.union([z.string(), z.null()]),
  folderId: z.union([z.string(), z.null()]),
  publicId: z.union([z.string(), z.null()]),
  customDomain: z.union([z.string(), z.null()]),
  workspaceId: z.string().min(1),
  resultsTablePreferences: z.union([
    z.object({
      columnsOrder: z.array(z.string()),
      columnsVisibility: z.record(z.string(), z.boolean()),
      columnsWidth: z.record(z.string(), z.number()),
    }),
    z.null(),
  ]),
  isArchived: z.boolean(),
  isClosed: z.boolean(),
  whatsAppCredentialsId: z.union([z.string(), z.null()]),
  riskLevel: z.union([z.number(), z.null()]),
  spaceId: z.union([z.string(), z.null()]),
})

export type V61 = z.infer<typeof V61Schema>

export const YesterdaySchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: z.string().exactOptional(),
})

export type Yesterday = z.infer<typeof YesterdaySchema>

export const TomorrowSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: z.string().exactOptional(),
})

export type Tomorrow = z.infer<typeof TomorrowSchema>

export const MomentOfTheDaySchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type MomentOfTheDay = z.infer<typeof MomentOfTheDaySchema>

export const EmptySchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type Empty = z.infer<typeof EmptySchema>

export const EnvironmentNameSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const UserIdSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type UserId = z.infer<typeof UserIdSchema>

export const ResultIdSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type ResultId = z.infer<typeof ResultIdSchema>

export const RandomIdSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type RandomId = z.infer<typeof RandomIdSchema>

export const PhoneNumberSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ContactNameSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type ContactName = z.infer<typeof ContactNameSchema>

export const TranscriptSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type Transcript = z.infer<typeof TranscriptSchema>

export const ReferralClickIdSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type ReferralClickId = z.infer<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type ReferralSourceId = z.infer<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum([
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

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const ShiftSchema = z.object({
  variableId: z.string().exactOptional(),
  isExecutedOnClient: z.boolean().exactOptional(),
  type: z.enum(['Pop', 'Shift']),
  saveItemInVariableId: z.string().exactOptional(),
})

export type Shift = z.infer<typeof ShiftSchema>

export const ContactSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Contact = z.infer<typeof ContactSchema>

export const CompleteregistrationSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Completeregistration = z.infer<typeof CompleteregistrationSchema>

export const ScheduleSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Schedule = z.infer<typeof ScheduleSchema>

export const SubmitapplicationSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Submitapplication = z.infer<typeof SubmitapplicationSchema>

export const ViewcontentSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Viewcontent = z.infer<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Addpaymentinfo = z.infer<typeof AddpaymentinfoSchema>

export const AddtocartSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Addtocart = z.infer<typeof AddtocartSchema>

export const AddtowishlistSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Addtowishlist = z.infer<typeof AddtowishlistSchema>

export const CustomizeproductSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Customizeproduct = z.infer<typeof CustomizeproductSchema>

export const DonateSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Donate = z.infer<typeof DonateSchema>

export const FindlocationSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Findlocation = z.infer<typeof FindlocationSchema>

export const InitiatecheckoutSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Initiatecheckout = z.infer<typeof InitiatecheckoutSchema>

export const PurchaseSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Purchase = z.infer<typeof PurchaseSchema>

export const SearchSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Search = z.infer<typeof SearchSchema>

export const StarttrialSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Starttrial = z.infer<typeof StarttrialSchema>

export const SubscribeSchema = z.object({
  pixelId: z.string().exactOptional(),
  isInitSkip: z.boolean().exactOptional(),
  params: z
    .array(
      z.object({ id: z.string(), key: z.string().exactOptional(), value: z.any().exactOptional() }),
    )
    .exactOptional(),
  eventType: z.enum([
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

export type Subscribe = z.infer<typeof SubscribeSchema>

export const V3Schema = z.object({
  version: z.enum(['3', '4', '5']),
  id: z.string(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z
                    .object({
                      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      comparisons: z.array(z.any()).exactOptional(),
                    })
                    .exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('a'),
                }),
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('b'),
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
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Get data from sheet'),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                    cellsToExtract: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    totalRowsToExtract: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
                  }),
                  InsertARowSchema,
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Update a row'),
                    cellsToUpsert: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Pabbly'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Zapier'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  icon: z.union([z.string(), z.null()]),
  folderId: z.union([z.string(), z.null()]),
  publicId: z.union([z.string(), z.null()]),
  customDomain: z.union([z.string(), z.null()]),
  workspaceId: z.string().min(1),
  resultsTablePreferences: z.union([
    z.object({
      columnsOrder: z.array(z.string()),
      columnsVisibility: z.record(z.string(), z.boolean()),
      columnsWidth: z.record(z.string(), z.number()),
    }),
    z.null(),
  ]),
  isArchived: z.boolean(),
  isClosed: z.boolean(),
  whatsAppCredentialsId: z.union([z.string(), z.null()]),
  riskLevel: z.union([z.number(), z.null()]),
  spaceId: z.union([z.string(), z.null()]),
})

export type V3 = z.infer<typeof V3Schema>

export const V4Schema = z.object({
  version: z.enum(['3', '4', '5']),
  id: z.string(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z
                    .object({
                      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      comparisons: z.array(z.any()).exactOptional(),
                    })
                    .exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('a'),
                }),
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('b'),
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
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Get data from sheet'),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                    cellsToExtract: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    totalRowsToExtract: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
                  }),
                  InsertARowSchema,
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Update a row'),
                    cellsToUpsert: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Pabbly'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Zapier'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  icon: z.union([z.string(), z.null()]),
  folderId: z.union([z.string(), z.null()]),
  publicId: z.union([z.string(), z.null()]),
  customDomain: z.union([z.string(), z.null()]),
  workspaceId: z.string().min(1),
  resultsTablePreferences: z.union([
    z.object({
      columnsOrder: z.array(z.string()),
      columnsVisibility: z.record(z.string(), z.boolean()),
      columnsWidth: z.record(z.string(), z.number()),
    }),
    z.null(),
  ]),
  isArchived: z.boolean(),
  isClosed: z.boolean(),
  whatsAppCredentialsId: z.union([z.string(), z.null()]),
  riskLevel: z.union([z.number(), z.null()]),
  spaceId: z.union([z.string(), z.null()]),
})

export type V4 = z.infer<typeof V4Schema>

export const V5Schema = z.object({
  version: z.enum(['3', '4', '5']),
  id: z.string(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z
                    .object({
                      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      comparisons: z.array(z.any()).exactOptional(),
                    })
                    .exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('a'),
                }),
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('b'),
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
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Get data from sheet'),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                    cellsToExtract: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    totalRowsToExtract: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
                  }),
                  InsertARowSchema,
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Update a row'),
                    cellsToUpsert: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Pabbly'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Zapier'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  icon: z.union([z.string(), z.null()]),
  folderId: z.union([z.string(), z.null()]),
  publicId: z.union([z.string(), z.null()]),
  customDomain: z.union([z.string(), z.null()]),
  workspaceId: z.string().min(1),
  resultsTablePreferences: z.union([
    z.object({
      columnsOrder: z.array(z.string()),
      columnsVisibility: z.record(z.string(), z.boolean()),
      columnsWidth: z.record(z.string(), z.number()),
    }),
    z.null(),
  ]),
  isArchived: z.boolean(),
  isClosed: z.boolean(),
  whatsAppCredentialsId: z.union([z.string(), z.null()]),
  riskLevel: z.union([z.number(), z.null()]),
  spaceId: z.union([z.string(), z.null()]),
})

export type V5 = z.infer<typeof V5Schema>

export const PublicTypebotV5Schema = z.object({
  id: z.string(),
  version: z.enum(['3', '4', '5']),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  typebotId: z.string(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.any().exactOptional(),
                          comparisons: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z
                    .object({
                      logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      comparisons: z.array(z.any()).exactOptional(),
                    })
                    .exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('a'),
                }),
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  path: z.literal('b'),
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
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Get data from sheet'),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                    cellsToExtract: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    totalRowsToExtract: z.enum(['All', 'First', 'Last', 'Random']).exactOptional(),
                  }),
                  InsertARowSchema,
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
                    action: z.literal('Update a row'),
                    cellsToUpsert: z
                      .array(
                        z.object({
                          column: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    referenceCell: z
                      .object({
                        column: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                        id: z.string(),
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        comparisons: z.array(z.any()).exactOptional(),
                        logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    credentialsId: z.string().exactOptional(),
                    sheetId: z.string().exactOptional(),
                    spreadsheetId: z.string().exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Pabbly'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('Zapier'),
              options: z
                .object({
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      id: z.string(),
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
              webhookId: z.string().exactOptional(),
            }),
          ]),
        ]),
      ),
    }),
  ),
  events: z.null(),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
})

export type PublicTypebotV5 = z.infer<typeof PublicTypebotV5Schema>

export const PublicTypebotV6Schema = z.object({
  id: z.string(),
  version: z.enum(['6', '6.1']),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  typebotId: z.string(),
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
                  variablesForTest: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  responseVariableMapping: z
                    .array(
                      z.object({
                        id: z.string(),
                        variableId: z.string().exactOptional(),
                        bodyPath: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  isCustomBody: z.boolean().exactOptional(),
                  isExecutedOnClient: z.boolean().exactOptional(),
                  webhook: z
                    .object({
                      queryParams: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      headers: z
                        .array(
                          z.object({
                            id: z.any().exactOptional(),
                            key: z.any().exactOptional(),
                            value: z.any().exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
                    messages: z
                      .array(z.union([z.any(), z.any(), z.any(), z.any(), z.any()]))
                      .exactOptional(),
                    tools: z.array(z.union([z.any(), z.any()])).exactOptional(),
                    temperature: z.union([z.string(), z.number()]).exactOptional(),
                    responseMapping: z
                      .array(
                        z.object({
                          item: z.any().exactOptional(),
                          variableId: z.any().exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
  ),
  events: z.tuple([
    z.object({
      id: z.string(),
      outgoingEdgeId: z.string().exactOptional(),
      graphCoordinates: z.object({ x: z.number(), y: z.number() }),
      type: z.literal('start'),
    }),
  ]),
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
        .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
    security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
  }),
})

export type PublicTypebotV6 = z.infer<typeof PublicTypebotV6Schema>

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getV1TypebotsTypebotIdLinkedTypebotsHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  response: z.object({
    typebots: z.array(
      z.union([
        z.object({
          version: z.enum(['3', '4', '5']),
          groups: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              graphCoordinates: z.object({ x: z.number(), y: z.number() }),
              blocks: z.array(
                z.union([
                  StartSchema,
                  z.union([
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('text'),
                      content: z
                        .object({
                          html: z.any().exactOptional(),
                          richText: z.any().exactOptional(),
                          plainText: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    ImageSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('video'),
                      content: z
                        .object({
                          url: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          type: z.any().exactOptional(),
                          height: z.any().exactOptional(),
                          aspectRatio: z.any().exactOptional(),
                          maxWidth: z.any().exactOptional(),
                          queryParamsStr: z.any().exactOptional(),
                          areControlsDisplayed: z.any().exactOptional(),
                          isAutoplayEnabled: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('embed'),
                      content: z
                        .object({
                          url: z.any().exactOptional(),
                          height: z.any().exactOptional(),
                          waitForEvent: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    AudioSchema,
                  ]),
                  z.union([
                    TextInputSchema,
                    EmailInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('number input'),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          labels: z.any().exactOptional(),
                          min: z.any().exactOptional(),
                          max: z.any().exactOptional(),
                          step: z.any().exactOptional(),
                          locale: z.any().exactOptional(),
                          style: z.any().exactOptional(),
                          currency: z.any().exactOptional(),
                          unit: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('rating input'),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          buttonType: z.any().exactOptional(),
                          length: z.any().exactOptional(),
                          startsAt: z.any().exactOptional(),
                          labels: z.any().exactOptional(),
                          customIcon: z.any().exactOptional(),
                          isOneClickSubmitEnabled: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    CardsSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('choice input'),
                      items: z.array(z.union([z.any(), z.null()])),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          isMultipleChoice: z.any().exactOptional(),
                          buttonLabel: z.any().exactOptional(),
                          dynamicVariableId: z.any().exactOptional(),
                          isSearchable: z.any().exactOptional(),
                          searchInputPlaceholder: z.any().exactOptional(),
                          areInitialSearchButtonsVisible: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('file input'),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          isRequired: z.any().exactOptional(),
                          isMultipleAllowed: z.any().exactOptional(),
                          labels: z.any().exactOptional(),
                          allowedFileTypes: z.any().exactOptional(),
                          capture: z.any().exactOptional(),
                          sizeLimit: z.any().exactOptional(),
                          visibility: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('picture choice input'),
                      items: z.array(z.union([z.any(), z.null()])),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          isMultipleChoice: z.any().exactOptional(),
                          isSearchable: z.any().exactOptional(),
                          buttonLabel: z.any().exactOptional(),
                          searchInputPlaceholder: z.any().exactOptional(),
                          dynamicItems: z.any().exactOptional(),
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
                      items: z.array(z.union([z.any(), z.null()])),
                      options: z.any().exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('AB test'),
                      items: z.tuple([z.union([z.any(), z.null()]), z.union([z.any(), z.null()])]),
                      options: z.object({ aPercent: z.any().exactOptional() }).exactOptional(),
                    }),
                  ]),
                  z.union([
                    ChatwootSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Google Analytics'),
                      options: z
                        .object({
                          trackingId: z.any().exactOptional(),
                          category: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          label: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          sendTo: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('OpenAI'),
                      options: z.union([z.any(), z.any(), z.any(), z.any()]).exactOptional(),
                    }),
                    EmailSchema,
                    PixelSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Google Sheets'),
                      options: z.union([z.any(), z.any(), z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Make.com'),
                      options: z
                        .object({
                          variablesForTest: z.any().exactOptional(),
                          responseVariableMapping: z.any().exactOptional(),
                          isCustomBody: z.any().exactOptional(),
                          isExecutedOnClient: z.any().exactOptional(),
                          webhook: z.any().exactOptional(),
                          timeout: z.any().exactOptional(),
                          proxyCredentialsId: z.any().exactOptional(),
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
                          variablesForTest: z.any().exactOptional(),
                          responseVariableMapping: z.any().exactOptional(),
                          isCustomBody: z.any().exactOptional(),
                          isExecutedOnClient: z.any().exactOptional(),
                          webhook: z.any().exactOptional(),
                          timeout: z.any().exactOptional(),
                          proxyCredentialsId: z.any().exactOptional(),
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
                          variablesForTest: z.any().exactOptional(),
                          responseVariableMapping: z.any().exactOptional(),
                          isCustomBody: z.any().exactOptional(),
                          isExecutedOnClient: z.any().exactOptional(),
                          webhook: z.any().exactOptional(),
                          timeout: z.any().exactOptional(),
                          proxyCredentialsId: z.any().exactOptional(),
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
                          variablesForTest: z.any().exactOptional(),
                          responseVariableMapping: z.any().exactOptional(),
                          isCustomBody: z.any().exactOptional(),
                          isExecutedOnClient: z.any().exactOptional(),
                          webhook: z.any().exactOptional(),
                          timeout: z.any().exactOptional(),
                          proxyCredentialsId: z.any().exactOptional(),
                        })
                        .exactOptional(),
                      webhookId: z.string().exactOptional(),
                    }),
                  ]),
                ]),
              ),
            }),
          ),
          variables: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              isSessionVariable: z.boolean().exactOptional(),
              value: z
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
                .exactOptional(),
            }),
          ),
          name: z.string(),
        }),
        z.object({
          version: z.enum(['6', '6.1']),
          groups: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              graphCoordinates: z.object({ x: z.number(), y: z.number() }),
              blocks: z.array(
                z.union([
                  StartSchema,
                  z.union([
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('text'),
                      content: z
                        .object({
                          html: z.any().exactOptional(),
                          richText: z.any().exactOptional(),
                          plainText: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    ImageSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('video'),
                      content: z
                        .object({
                          url: z.any().exactOptional(),
                          id: z.any().exactOptional(),
                          type: z.any().exactOptional(),
                          height: z.any().exactOptional(),
                          aspectRatio: z.any().exactOptional(),
                          maxWidth: z.any().exactOptional(),
                          queryParamsStr: z.any().exactOptional(),
                          areControlsDisplayed: z.any().exactOptional(),
                          isAutoplayEnabled: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('embed'),
                      content: z
                        .object({
                          url: z.any().exactOptional(),
                          height: z.any().exactOptional(),
                          waitForEvent: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    AudioSchema,
                  ]),
                  z.union([
                    TextInputSchema,
                    EmailInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('number input'),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          labels: z.any().exactOptional(),
                          min: z.any().exactOptional(),
                          max: z.any().exactOptional(),
                          step: z.any().exactOptional(),
                          locale: z.any().exactOptional(),
                          style: z.any().exactOptional(),
                          currency: z.any().exactOptional(),
                          unit: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('rating input'),
                      options: z
                        .object({
                          variableId: z.any().exactOptional(),
                          buttonType: z.any().exactOptional(),
                          length: z.any().exactOptional(),
                          startsAt: z.any().exactOptional(),
                          labels: z.any().exactOptional(),
                          customIcon: z.any().exactOptional(),
                          isOneClickSubmitEnabled: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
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
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Google Analytics'),
                      options: z
                        .object({
                          trackingId: z.any().exactOptional(),
                          category: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          label: z.any().exactOptional(),
                          value: z.any().exactOptional(),
                          sendTo: z.any().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('OpenAI'),
                      options: z.union([z.any(), z.any(), z.any(), z.any()]).exactOptional(),
                    }),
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
                          variablesForTest: z.any().exactOptional(),
                          responseVariableMapping: z.any().exactOptional(),
                          isCustomBody: z.any().exactOptional(),
                          isExecutedOnClient: z.any().exactOptional(),
                          webhook: z.any().exactOptional(),
                          timeout: z.any().exactOptional(),
                          proxyCredentialsId: z.any().exactOptional(),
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
                        .union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any(), z.any()])
                        .exactOptional(),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('dify-ai'),
                      options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('mistral'),
                      options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                    }),
                    ElevenlabsSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('anthropic'),
                      options: z.union([z.any(), z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('together-ai'),
                      options: z.union([z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('open-router'),
                      options: z.union([z.any(), z.any()]).exactOptional(),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('groq'),
                      options: z.union([z.any(), z.any()]).exactOptional(),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('perplexity'),
                      options: z.union([z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('deepseek'),
                      options: z.union([z.any(), z.any()]).exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('blink'),
                      options: z
                        .union([z.any(), z.any(), z.any(), z.any(), z.any()])
                        .exactOptional(),
                    }),
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
          variables: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              isSessionVariable: z.boolean().exactOptional(),
              value: z
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
                .exactOptional(),
            }),
          ),
          name: z.string(),
        }),
      ]),
    ),
  }),
})

export const getV1TypebotsTypebotIdAnalyticsInDepthDataHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  query: z.object({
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
  response: z.object({
    totalAnswers: z.array(
      z.object({ blockId: z.string(), itemId: z.string().exactOptional(), total: z.number() }),
    ),
    offDefaultPathVisitedEdges: z.array(
      z.object({
        id: z.string(),
        total: z.number(),
        to: z.union([
          z.object({ groupId: z.string(), blockId: z.string().exactOptional() }),
          z.null(),
        ]),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdAnalyticsStatsHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  query: z.object({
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
  response: z.object({
    stats: z.object({
      totalViews: z.number(),
      totalStarts: z.number(),
      totalCompleted: z.number(),
    }),
  }),
})

export const patchV1WorkspacesWorkspaceIdSpacesSpaceIdHandler = defineHandler({
  param: z.object({ workspaceId: z.string().min(1), spaceId: z.string().min(1) }),
  json: z.strictObject({
    name: z
      .union([z.any().refine((val) => typeof val !== 'string' || val.length >= 1), z.null()])
      .exactOptional(),
    icon: z
      .union([z.union([z.union([z.string(), z.string()]), z.null()]), z.null()])
      .exactOptional(),
  }),
  response: z.union([z.any(), z.any()]),
})

export const getV1WorkspacesHandler = defineHandler({
  response: z.object({
    workspaces: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        icon: z.union([z.string(), z.null()]),
        plan: z.enum([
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
  json: z.object({ icon: z.string().exactOptional(), name: z.string() }),
  response: z.object({
    workspace: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      name: z.string(),
      icon: z.union([z.string(), z.null()]),
      plan: z.enum([
        'FREE',
        'STARTER',
        'PRO',
        'LIFETIME',
        'OFFERED',
        'CUSTOM',
        'UNLIMITED',
        'ENTERPRISE',
      ]),
      stripeId: z.union([z.string(), z.null()]),
      settings: z.union([z.object({}), z.null()]),
      isSuspended: z.boolean(),
      isPastDue: z.boolean(),
      isVerified: z.union([z.boolean(), z.null()]),
      chatsHardLimit: z.union([z.number(), z.null()]),
      lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
    }),
  }),
})

export const getV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({
    workspace: z.union([
      z.object({
        id: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        name: z.string(),
        icon: z.union([z.string(), z.null()]),
        plan: z.enum([
          'FREE',
          'STARTER',
          'PRO',
          'LIFETIME',
          'OFFERED',
          'CUSTOM',
          'UNLIMITED',
          'ENTERPRISE',
        ]),
        stripeId: z.union([z.string(), z.null()]),
        settings: z.union([z.object({}), z.null()]),
        customChatsLimit: z.union([z.number(), z.null()]),
        customSeatsLimit: z.union([z.number(), z.null()]),
        isSuspended: z.boolean(),
        isPastDue: z.boolean(),
        isVerified: z.union([z.boolean(), z.null()]),
        chatsHardLimit: z.union([z.number(), z.null()]),
        lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
      }),
      z.object({
        id: z.string(),
        name: z.string(),
        icon: z.union([z.string(), z.null()]),
        plan: z.enum([
          'FREE',
          'STARTER',
          'PRO',
          'LIFETIME',
          'OFFERED',
          'CUSTOM',
          'UNLIMITED',
          'ENTERPRISE',
        ]),
        isSuspended: z.boolean(),
        isPastDue: z.boolean(),
        isVerified: z.union([z.boolean(), z.null()]),
      }),
    ]),
    currentUserMode: z.enum(['read', 'write', 'guest']),
  }),
})

export const deleteV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({ message: z.string() }),
})

export const patchV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  json: z.object({ name: z.string().exactOptional(), icon: z.string().exactOptional() }),
  response: z.object({
    workspace: z.object({ name: z.string(), icon: z.union([z.string(), z.null()]) }),
  }),
})

export const getV1WorkspacesWorkspaceIdMembersHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({
    members: z.array(
      z.object({
        workspaceId: z.string(),
        userId: z.string(),
        user: z.object({
          name: z.union([z.string(), z.null()]),
          email: z.union([z.string(), z.null()]),
          image: z.union([z.string(), z.null()]),
        }),
        role: z.enum(['ADMIN', 'MEMBER', 'GUEST']),
      }),
    ),
  }),
})

export const getV1WorkspacesWorkspaceIdInvitationsHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({
    invitations: z.array(
      z.object({
        id: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        email: z.string(),
        type: z.enum(['ADMIN', 'MEMBER', 'GUEST']),
      }),
    ),
  }),
})

export const getV1TypebotsHandler = defineHandler({
  query: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
    folderId: z.string().exactOptional(),
  }),
  response: z.object({
    typebots: z.array(
      z.object({
        name: z.string(),
        icon: z.union([z.string(), z.null()]),
        id: z.string(),
        spaceId: z.union([z.string(), z.null()]),
        createdAt: z.iso.datetime({ offset: true }),
        publishedTypebotId: z.string().exactOptional(),
        accessRight: z.enum(['read', 'write', 'guest']),
      }),
    ),
  }),
})

export const postV1TypebotsHandler = defineHandler({
  json: z.object({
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
              .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  response: z.object({
    typebot: z.object({
      version: z.enum(['6', '6.1']),
      id: z.string(),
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
              z.union([
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('text'),
                  content: z
                    .object({
                      html: z.string().exactOptional(),
                      richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      plainText: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                ImageSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('video'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
                      height: z.any().exactOptional(),
                      aspectRatio: z.string().exactOptional(),
                      maxWidth: z.string().exactOptional(),
                      queryParamsStr: z.string().exactOptional(),
                      areControlsDisplayed: z.boolean().exactOptional(),
                      isAutoplayEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('embed'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      height: z.any().exactOptional(),
                      waitForEvent: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          name: z.string().exactOptional(),
                          saveDataInVariableId: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                AudioSchema,
              ]),
              z.union([
                TextInputSchema,
                EmailInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('number input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      labels: z
                        .object({
                          placeholder: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      min: z.any().exactOptional(),
                      max: z.any().exactOptional(),
                      step: z.any().exactOptional(),
                      locale: z
                        .string()
                        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                        .exactOptional(),
                      style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                      currency: z.string().exactOptional(),
                      unit: z
                        .enum([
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
                        ])
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('rating input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      buttonType: z
                        .union([z.literal('Icons'), z.literal('Numbers')])
                        .exactOptional(),
                      length: z.number().exactOptional(),
                      startsAt: z.any().exactOptional(),
                      labels: z
                        .object({
                          left: z.string().exactOptional(),
                          right: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      customIcon: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          svg: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      isOneClickSubmitEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('Google Analytics'),
                  options: z
                    .object({
                      trackingId: z.string().exactOptional(),
                      category: z.string().exactOptional(),
                      action: z.string().exactOptional(),
                      label: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                      sendTo: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('OpenAI'),
                  options: z
                    .union([
                      z.object({
                        task: z.any().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      z.object({
                        task: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        advancedSettings: z
                          .object({ temperature: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ])
                    .exactOptional(),
                }),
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
                          queryParams: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          headers: z.array(z.union([z.any(), z.null()])).exactOptional(),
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
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      AskAssistantSchema,
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Ask Model'),
                        model: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                        instructions: z.string().exactOptional(),
                        responseIdVariableId: z.string().exactOptional(),
                        fileSearchVectorStoreIds: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
                        fileSearchMaxNumResults: z.any().exactOptional(),
                        fileSearchScoreThreshold: z.any().exactOptional(),
                        webSearchEnabled: z.boolean().exactOptional(),
                        codeInterpreterEnabled: z.boolean().exactOptional(),
                        functions: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('dify-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        query: z.string().exactOptional(),
                        conversationVariableId: z.string().exactOptional(),
                        user: z.string().exactOptional(),
                        inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseMapping: z.any().exactOptional(),
                      }),
                      QueryKnowledgeBaseSchema,
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('mistral'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ElevenlabsSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('anthropic'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        systemMessage: z.string().exactOptional(),
                        temperature: z.any().exactOptional(),
                        maxTokens: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('together-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('open-router'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                NocodbSchema,
                SegmentSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('groq'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ZendeskSchema,
                PosthogSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('perplexity'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('deepseek'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('blink'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      GetUsersSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Send Feed Event'),
                        categoryId: z.string().exactOptional(),
                        ribbonColor: z.string().exactOptional(),
                        sections: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        allowComments: z.boolean().exactOptional(),
                        allowReactions: z.boolean().exactOptional(),
                        userIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        groupIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        pushNotification: z
                          .object({ title: z.any().exactOptional(), text: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      SendChatMessageSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Redirect'),
                        url: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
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
            .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
      selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
        whatsApp: z.any().exactOptional(),
        publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
        security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
      }),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      icon: z.union([z.string(), z.null()]),
      folderId: z.union([z.string(), z.null()]),
      publicId: z.union([z.string(), z.null()]),
      customDomain: z.union([z.string(), z.null()]),
      workspaceId: z.string().min(1),
      resultsTablePreferences: z.union([
        z.object({
          columnsOrder: z.array(z.string()),
          columnsVisibility: z.record(z.string(), z.boolean()),
          columnsWidth: z.record(z.string(), z.number()),
        }),
        z.null(),
      ]),
      isArchived: z.boolean(),
      isClosed: z.boolean(),
      whatsAppCredentialsId: z.union([z.string(), z.null()]),
      riskLevel: z.union([z.number(), z.null()]),
      spaceId: z.union([z.string(), z.null()]),
    }),
  }),
})

export const getV1TypebotsTypebotIdHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  query: z.object({
    migrateToLatestVersion: z
      .stringbool()
      .default(false)
      .meta({
        description: 'If enabled, the typebot will be converted to the latest schema version',
      })
      .exactOptional(),
  }),
  response: z.object({
    typebot: z.union([
      z.object({
        version: z.enum(['6', '6.1']),
        id: z.string(),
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
                z.union([
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('text'),
                    content: z
                      .object({
                        html: z.string().exactOptional(),
                        richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        plainText: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  ImageSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('video'),
                    content: z
                      .object({
                        url: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        type: z
                          .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                          .exactOptional(),
                        height: z.any().exactOptional(),
                        aspectRatio: z.string().exactOptional(),
                        maxWidth: z.string().exactOptional(),
                        queryParamsStr: z.string().exactOptional(),
                        areControlsDisplayed: z.boolean().exactOptional(),
                        isAutoplayEnabled: z.boolean().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('embed'),
                    content: z
                      .object({
                        url: z.string().exactOptional(),
                        height: z.any().exactOptional(),
                        waitForEvent: z
                          .object({
                            isEnabled: z.any().exactOptional(),
                            name: z.any().exactOptional(),
                            saveDataInVariableId: z.any().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  AudioSchema,
                ]),
                z.union([
                  TextInputSchema,
                  EmailInputSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('number input'),
                    options: z
                      .object({
                        variableId: z.string().exactOptional(),
                        labels: z
                          .object({
                            placeholder: z.any().exactOptional(),
                            button: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        min: z.any().exactOptional(),
                        max: z.any().exactOptional(),
                        step: z.any().exactOptional(),
                        locale: z
                          .string()
                          .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                          .exactOptional(),
                        style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                        currency: z.string().exactOptional(),
                        unit: z
                          .enum([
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
                          ])
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('rating input'),
                    options: z
                      .object({
                        variableId: z.string().exactOptional(),
                        buttonType: z.union([z.any(), z.any()]).exactOptional(),
                        length: z.number().exactOptional(),
                        startsAt: z.any().exactOptional(),
                        labels: z
                          .object({
                            left: z.any().exactOptional(),
                            right: z.any().exactOptional(),
                            button: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        customIcon: z
                          .object({
                            isEnabled: z.any().exactOptional(),
                            svg: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        isOneClickSubmitEnabled: z.boolean().exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('Google Analytics'),
                    options: z
                      .object({
                        trackingId: z.string().exactOptional(),
                        category: z.string().exactOptional(),
                        action: z.string().exactOptional(),
                        label: z.string().exactOptional(),
                        value: z.any().exactOptional(),
                        sendTo: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('OpenAI'),
                    options: z
                      .union([
                        z.object({
                          task: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                        }),
                        z.object({
                          task: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          advancedSettings: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                        }),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ])
                      .exactOptional(),
                  }),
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
                        variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseVariableMapping: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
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
                        z.object({
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          message: z.any().exactOptional(),
                          instructions: z.any().exactOptional(),
                          responseIdVariableId: z.any().exactOptional(),
                          fileSearchVectorStoreIds: z.any().exactOptional(),
                          fileSearchMaxNumResults: z.any().exactOptional(),
                          fileSearchScoreThreshold: z.any().exactOptional(),
                          webSearchEnabled: z.any().exactOptional(),
                          codeInterpreterEnabled: z.any().exactOptional(),
                          functions: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                        z.object({
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          prompt: z.any().exactOptional(),
                          variablesToExtract: z.any().exactOptional(),
                        }),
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
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('dify-ai'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          query: z.any().exactOptional(),
                          conversationVariableId: z.any().exactOptional(),
                          user: z.any().exactOptional(),
                          inputs: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                        QueryKnowledgeBaseSchema,
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('mistral'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          prompt: z.any().exactOptional(),
                          variablesToExtract: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  ElevenlabsSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('anthropic'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          systemMessage: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          maxTokens: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          prompt: z.any().exactOptional(),
                          variablesToExtract: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('together-ai'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('open-router'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  NocodbSchema,
                  SegmentSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('groq'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  ZendeskSchema,
                  PosthogSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('perplexity'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('deepseek'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          tools: z.any().exactOptional(),
                          temperature: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('blink'),
                    options: z
                      .union([
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                        }),
                        GetUsersSchema,
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          categoryId: z.any().exactOptional(),
                          ribbonColor: z.any().exactOptional(),
                          sections: z.any().exactOptional(),
                          allowComments: z.any().exactOptional(),
                          allowReactions: z.any().exactOptional(),
                          userIds: z.any().exactOptional(),
                          groupIds: z.any().exactOptional(),
                          pushNotification: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                        }),
                        SendChatMessageSchema,
                        z.object({
                          credentialsId: z.any().exactOptional(),
                          action: z.any().exactOptional(),
                          url: z.any().exactOptional(),
                        }),
                      ])
                      .exactOptional(),
                  }),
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
              .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
        selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
          whatsApp: z.any().exactOptional(),
          publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
          security: z
            .object({ allowedOrigins: z.array(z.string()).exactOptional() })
            .exactOptional(),
        }),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        icon: z.union([z.string(), z.null()]),
        folderId: z.union([z.string(), z.null()]),
        publicId: z.union([z.string(), z.null()]),
        customDomain: z.union([z.string(), z.null()]),
        workspaceId: z.string().min(1),
        resultsTablePreferences: z.union([
          z.object({
            columnsOrder: z.array(z.string()),
            columnsVisibility: z.record(z.string(), z.boolean()),
            columnsWidth: z.record(z.string(), z.number()),
          }),
          z.null(),
        ]),
        isArchived: z.boolean(),
        isClosed: z.boolean(),
        whatsAppCredentialsId: z.union([z.string(), z.null()]),
        riskLevel: z.union([z.number(), z.null()]),
        spaceId: z.union([z.string(), z.null()]),
      }),
      z.object({
        version: z.enum(['3', '4', '5']),
        id: z.string(),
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
                z.union([
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('text'),
                    content: z
                      .object({
                        html: z.string().exactOptional(),
                        richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        plainText: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  ImageSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('video'),
                    content: z
                      .object({
                        url: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        type: z
                          .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                          .exactOptional(),
                        height: z.any().exactOptional(),
                        aspectRatio: z.string().exactOptional(),
                        maxWidth: z.string().exactOptional(),
                        queryParamsStr: z.string().exactOptional(),
                        areControlsDisplayed: z.boolean().exactOptional(),
                        isAutoplayEnabled: z.boolean().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('embed'),
                    content: z
                      .object({
                        url: z.string().exactOptional(),
                        height: z.any().exactOptional(),
                        waitForEvent: z
                          .object({
                            isEnabled: z.any().exactOptional(),
                            name: z.any().exactOptional(),
                            saveDataInVariableId: z.any().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  AudioSchema,
                ]),
                z.union([
                  TextInputSchema,
                  EmailInputSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('number input'),
                    options: z
                      .object({
                        variableId: z.string().exactOptional(),
                        labels: z
                          .object({
                            placeholder: z.any().exactOptional(),
                            button: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        min: z.any().exactOptional(),
                        max: z.any().exactOptional(),
                        step: z.any().exactOptional(),
                        locale: z
                          .string()
                          .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                          .exactOptional(),
                        style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                        currency: z.string().exactOptional(),
                        unit: z
                          .enum([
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
                          ])
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  UrlInputSchema,
                  PhoneNumberInputSchema,
                  DateInputSchema,
                  TimeInputSchema,
                  PaymentInputSchema,
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('rating input'),
                    options: z
                      .object({
                        variableId: z.string().exactOptional(),
                        buttonType: z.union([z.any(), z.any()]).exactOptional(),
                        length: z.number().exactOptional(),
                        startsAt: z.any().exactOptional(),
                        labels: z
                          .object({
                            left: z.any().exactOptional(),
                            right: z.any().exactOptional(),
                            button: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        customIcon: z
                          .object({
                            isEnabled: z.any().exactOptional(),
                            svg: z.any().exactOptional(),
                          })
                          .exactOptional(),
                        isOneClickSubmitEnabled: z.boolean().exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('Google Analytics'),
                    options: z
                      .object({
                        trackingId: z.string().exactOptional(),
                        category: z.string().exactOptional(),
                        action: z.string().exactOptional(),
                        label: z.string().exactOptional(),
                        value: z.any().exactOptional(),
                        sendTo: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    id: z.string(),
                    outgoingEdgeId: z.string().exactOptional(),
                    type: z.literal('OpenAI'),
                    options: z
                      .union([
                        z.object({
                          task: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                        }),
                        z.object({
                          task: z.any().exactOptional(),
                          model: z.any().exactOptional(),
                          messages: z.any().exactOptional(),
                          advancedSettings: z.any().exactOptional(),
                          responseMapping: z.any().exactOptional(),
                          credentialsId: z.any().exactOptional(),
                          baseUrl: z.any().exactOptional(),
                          apiVersion: z.any().exactOptional(),
                        }),
                        CreateImageSchema,
                        CreateSpeechSchema,
                      ])
                      .exactOptional(),
                  }),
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
                        variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseVariableMapping: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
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
                        variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseVariableMapping: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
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
                        variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseVariableMapping: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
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
                        variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseVariableMapping: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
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
              .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
        selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
          whatsApp: z.any().exactOptional(),
          publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
          security: z
            .object({ allowedOrigins: z.array(z.string()).exactOptional() })
            .exactOptional(),
        }),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        icon: z.union([z.string(), z.null()]),
        folderId: z.union([z.string(), z.null()]),
        publicId: z.union([z.string(), z.null()]),
        customDomain: z.union([z.string(), z.null()]),
        workspaceId: z.string().min(1),
        resultsTablePreferences: z.union([
          z.object({
            columnsOrder: z.array(z.string()),
            columnsVisibility: z.record(z.string(), z.boolean()),
            columnsWidth: z.record(z.string(), z.number()),
          }),
          z.null(),
        ]),
        isArchived: z.boolean(),
        isClosed: z.boolean(),
        whatsAppCredentialsId: z.union([z.string(), z.null()]),
        riskLevel: z.union([z.number(), z.null()]),
        spaceId: z.union([z.string(), z.null()]),
      }),
    ]),
    currentUserMode: z.enum(['guest', 'read', 'write']),
  }),
})

export const deleteV1TypebotsTypebotIdHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  response: z.object({ message: z.literal('success') }),
})

export const patchV1TypebotsTypebotIdHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  json: z.object({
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  response: z.object({
    typebot: z.object({
      version: z.enum(['6', '6.1']),
      id: z.string(),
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
              z.union([
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('text'),
                  content: z
                    .object({
                      html: z.string().exactOptional(),
                      richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      plainText: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                ImageSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('video'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
                      height: z.any().exactOptional(),
                      aspectRatio: z.string().exactOptional(),
                      maxWidth: z.string().exactOptional(),
                      queryParamsStr: z.string().exactOptional(),
                      areControlsDisplayed: z.boolean().exactOptional(),
                      isAutoplayEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('embed'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      height: z.any().exactOptional(),
                      waitForEvent: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          name: z.string().exactOptional(),
                          saveDataInVariableId: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                AudioSchema,
              ]),
              z.union([
                TextInputSchema,
                EmailInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('number input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      labels: z
                        .object({
                          placeholder: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      min: z.any().exactOptional(),
                      max: z.any().exactOptional(),
                      step: z.any().exactOptional(),
                      locale: z
                        .string()
                        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                        .exactOptional(),
                      style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                      currency: z.string().exactOptional(),
                      unit: z
                        .enum([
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
                        ])
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('rating input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      buttonType: z
                        .union([z.literal('Icons'), z.literal('Numbers')])
                        .exactOptional(),
                      length: z.number().exactOptional(),
                      startsAt: z.any().exactOptional(),
                      labels: z
                        .object({
                          left: z.string().exactOptional(),
                          right: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      customIcon: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          svg: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      isOneClickSubmitEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('Google Analytics'),
                  options: z
                    .object({
                      trackingId: z.string().exactOptional(),
                      category: z.string().exactOptional(),
                      action: z.string().exactOptional(),
                      label: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                      sendTo: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('OpenAI'),
                  options: z
                    .union([
                      z.object({
                        task: z.any().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      z.object({
                        task: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        advancedSettings: z
                          .object({ temperature: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ])
                    .exactOptional(),
                }),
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
                          queryParams: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          headers: z.array(z.union([z.any(), z.null()])).exactOptional(),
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
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      AskAssistantSchema,
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Ask Model'),
                        model: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                        instructions: z.string().exactOptional(),
                        responseIdVariableId: z.string().exactOptional(),
                        fileSearchVectorStoreIds: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
                        fileSearchMaxNumResults: z.any().exactOptional(),
                        fileSearchScoreThreshold: z.any().exactOptional(),
                        webSearchEnabled: z.boolean().exactOptional(),
                        codeInterpreterEnabled: z.boolean().exactOptional(),
                        functions: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('dify-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        query: z.string().exactOptional(),
                        conversationVariableId: z.string().exactOptional(),
                        user: z.string().exactOptional(),
                        inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseMapping: z.any().exactOptional(),
                      }),
                      QueryKnowledgeBaseSchema,
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('mistral'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ElevenlabsSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('anthropic'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        systemMessage: z.string().exactOptional(),
                        temperature: z.any().exactOptional(),
                        maxTokens: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('together-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('open-router'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                NocodbSchema,
                SegmentSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('groq'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ZendeskSchema,
                PosthogSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('perplexity'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('deepseek'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('blink'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      GetUsersSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Send Feed Event'),
                        categoryId: z.string().exactOptional(),
                        ribbonColor: z.string().exactOptional(),
                        sections: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        allowComments: z.boolean().exactOptional(),
                        allowReactions: z.boolean().exactOptional(),
                        userIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        groupIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        pushNotification: z
                          .object({ title: z.any().exactOptional(), text: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      SendChatMessageSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Redirect'),
                        url: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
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
            .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
      selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
        whatsApp: z.any().exactOptional(),
        publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
        security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
      }),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      icon: z.union([z.string(), z.null()]),
      folderId: z.union([z.string(), z.null()]),
      publicId: z.union([z.string(), z.null()]),
      customDomain: z.union([z.string(), z.null()]),
      workspaceId: z.string().min(1),
      resultsTablePreferences: z.union([
        z.object({
          columnsOrder: z.array(z.string()),
          columnsVisibility: z.record(z.string(), z.boolean()),
          columnsWidth: z.record(z.string(), z.number()),
        }),
        z.null(),
      ]),
      isArchived: z.boolean(),
      isClosed: z.boolean(),
      whatsAppCredentialsId: z.union([z.string(), z.null()]),
      riskLevel: z.union([z.number(), z.null()]),
      spaceId: z.union([z.string(), z.null()]),
    }),
  }),
})

export const postV1TypebotsTypebotIdPublishHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  response: z.object({
    message: z.literal('success'),
    warnings: z
      .array(z.object({ type: z.literal('trademarkInfringement'), trademark: z.string() }))
      .exactOptional(),
  }),
})

export const postV1TypebotsTypebotIdUnpublishHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  response: z.object({ message: z.literal('success') }),
})

export const getV1TypebotsTypebotIdPublishedTypebotHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  query: z.object({
    migrateToLatestVersion: z
      .stringbool()
      .default(false)
      .meta({
        description: 'If enabled, the typebot will be converted to the latest schema version',
      })
      .exactOptional(),
  }),
  response: z.object({
    publishedTypebot: z.union([
      z.union([
        z.object({
          id: z.string(),
          version: z.enum(['6', '6.1']),
          createdAt: z.iso.datetime({ offset: true }),
          updatedAt: z.iso.datetime({ offset: true }),
          lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
          typebotId: z.string(),
          groups: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              graphCoordinates: z.object({ x: z.number(), y: z.number() }),
              blocks: z.array(
                z.union([
                  StartSchema,
                  z.union([
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('text'),
                      content: z
                        .object({
                          html: z.string().exactOptional(),
                          richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          plainText: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    ImageSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('video'),
                      content: z
                        .object({
                          url: z.string().exactOptional(),
                          id: z.string().exactOptional(),
                          type: z
                            .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                            .exactOptional(),
                          height: z.any().exactOptional(),
                          aspectRatio: z.string().exactOptional(),
                          maxWidth: z.string().exactOptional(),
                          queryParamsStr: z.string().exactOptional(),
                          areControlsDisplayed: z.boolean().exactOptional(),
                          isAutoplayEnabled: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('embed'),
                      content: z
                        .object({
                          url: z.string().exactOptional(),
                          height: z.any().exactOptional(),
                          waitForEvent: z
                            .object({
                              isEnabled: z.any().exactOptional(),
                              name: z.any().exactOptional(),
                              saveDataInVariableId: z.any().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    AudioSchema,
                  ]),
                  z.union([
                    TextInputSchema,
                    EmailInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('number input'),
                      options: z
                        .object({
                          variableId: z.string().exactOptional(),
                          labels: z
                            .object({
                              placeholder: z.any().exactOptional(),
                              button: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          min: z.any().exactOptional(),
                          max: z.any().exactOptional(),
                          step: z.any().exactOptional(),
                          locale: z
                            .string()
                            .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                            .exactOptional(),
                          style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                          currency: z.string().exactOptional(),
                          unit: z
                            .enum([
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
                            ])
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('rating input'),
                      options: z
                        .object({
                          variableId: z.string().exactOptional(),
                          buttonType: z.union([z.any(), z.any()]).exactOptional(),
                          length: z.number().exactOptional(),
                          startsAt: z.any().exactOptional(),
                          labels: z
                            .object({
                              left: z.any().exactOptional(),
                              right: z.any().exactOptional(),
                              button: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          customIcon: z
                            .object({
                              isEnabled: z.any().exactOptional(),
                              svg: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          isOneClickSubmitEnabled: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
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
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Google Analytics'),
                      options: z
                        .object({
                          trackingId: z.string().exactOptional(),
                          category: z.string().exactOptional(),
                          action: z.string().exactOptional(),
                          label: z.string().exactOptional(),
                          value: z.any().exactOptional(),
                          sendTo: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('OpenAI'),
                      options: z
                        .union([
                          z.object({
                            task: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                          }),
                          z.object({
                            task: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            advancedSettings: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                          }),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ])
                        .exactOptional(),
                    }),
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
                          variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          responseVariableMapping: z
                            .array(z.union([z.any(), z.null()]))
                            .exactOptional(),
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
                          z.object({
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            message: z.any().exactOptional(),
                            instructions: z.any().exactOptional(),
                            responseIdVariableId: z.any().exactOptional(),
                            fileSearchVectorStoreIds: z.any().exactOptional(),
                            fileSearchMaxNumResults: z.any().exactOptional(),
                            fileSearchScoreThreshold: z.any().exactOptional(),
                            webSearchEnabled: z.any().exactOptional(),
                            codeInterpreterEnabled: z.any().exactOptional(),
                            functions: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                          z.object({
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            prompt: z.any().exactOptional(),
                            variablesToExtract: z.any().exactOptional(),
                          }),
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
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('dify-ai'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            query: z.any().exactOptional(),
                            conversationVariableId: z.any().exactOptional(),
                            user: z.any().exactOptional(),
                            inputs: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                          QueryKnowledgeBaseSchema,
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('mistral'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            prompt: z.any().exactOptional(),
                            variablesToExtract: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    ElevenlabsSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('anthropic'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            systemMessage: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            maxTokens: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            prompt: z.any().exactOptional(),
                            variablesToExtract: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('together-ai'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('open-router'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('groq'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('perplexity'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('deepseek'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            tools: z.any().exactOptional(),
                            temperature: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('blink'),
                      options: z
                        .union([
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                          }),
                          GetUsersSchema,
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            categoryId: z.any().exactOptional(),
                            ribbonColor: z.any().exactOptional(),
                            sections: z.any().exactOptional(),
                            allowComments: z.any().exactOptional(),
                            allowReactions: z.any().exactOptional(),
                            userIds: z.any().exactOptional(),
                            groupIds: z.any().exactOptional(),
                            pushNotification: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                          }),
                          SendChatMessageSchema,
                          z.object({
                            credentialsId: z.any().exactOptional(),
                            action: z.any().exactOptional(),
                            url: z.any().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                    }),
                    GmailSchema,
                  ]),
                ]),
              ),
            }),
          ),
          events: z.tuple([
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              graphCoordinates: z.object({ x: z.number(), y: z.number() }),
              type: z.literal('start'),
            }),
          ]),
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
            whatsApp: z.any().exactOptional(),
            publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
            security: z
              .object({ allowedOrigins: z.array(z.string()).exactOptional() })
              .exactOptional(),
          }),
        }),
        z.object({
          id: z.string(),
          version: z.enum(['3', '4', '5']),
          createdAt: z.iso.datetime({ offset: true }),
          updatedAt: z.iso.datetime({ offset: true }),
          lastActivityAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
          typebotId: z.string(),
          groups: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              graphCoordinates: z.object({ x: z.number(), y: z.number() }),
              blocks: z.array(
                z.union([
                  StartSchema,
                  z.union([
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('text'),
                      content: z
                        .object({
                          html: z.string().exactOptional(),
                          richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          plainText: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    ImageSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('video'),
                      content: z
                        .object({
                          url: z.string().exactOptional(),
                          id: z.string().exactOptional(),
                          type: z
                            .enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])
                            .exactOptional(),
                          height: z.any().exactOptional(),
                          aspectRatio: z.string().exactOptional(),
                          maxWidth: z.string().exactOptional(),
                          queryParamsStr: z.string().exactOptional(),
                          areControlsDisplayed: z.boolean().exactOptional(),
                          isAutoplayEnabled: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('embed'),
                      content: z
                        .object({
                          url: z.string().exactOptional(),
                          height: z.any().exactOptional(),
                          waitForEvent: z
                            .object({
                              isEnabled: z.any().exactOptional(),
                              name: z.any().exactOptional(),
                              saveDataInVariableId: z.any().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    AudioSchema,
                  ]),
                  z.union([
                    TextInputSchema,
                    EmailInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('number input'),
                      options: z
                        .object({
                          variableId: z.string().exactOptional(),
                          labels: z
                            .object({
                              placeholder: z.any().exactOptional(),
                              button: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          min: z.any().exactOptional(),
                          max: z.any().exactOptional(),
                          step: z.any().exactOptional(),
                          locale: z
                            .string()
                            .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                            .exactOptional(),
                          style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                          currency: z.string().exactOptional(),
                          unit: z
                            .enum([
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
                            ])
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('rating input'),
                      options: z
                        .object({
                          variableId: z.string().exactOptional(),
                          buttonType: z.union([z.any(), z.any()]).exactOptional(),
                          length: z.number().exactOptional(),
                          startsAt: z.any().exactOptional(),
                          labels: z
                            .object({
                              left: z.any().exactOptional(),
                              right: z.any().exactOptional(),
                              button: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          customIcon: z
                            .object({
                              isEnabled: z.any().exactOptional(),
                              svg: z.any().exactOptional(),
                            })
                            .exactOptional(),
                          isOneClickSubmitEnabled: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    }),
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
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('Google Analytics'),
                      options: z
                        .object({
                          trackingId: z.string().exactOptional(),
                          category: z.string().exactOptional(),
                          action: z.string().exactOptional(),
                          label: z.string().exactOptional(),
                          value: z.any().exactOptional(),
                          sendTo: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      id: z.string(),
                      outgoingEdgeId: z.string().exactOptional(),
                      type: z.literal('OpenAI'),
                      options: z
                        .union([
                          z.object({
                            task: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                          }),
                          z.object({
                            task: z.any().exactOptional(),
                            model: z.any().exactOptional(),
                            messages: z.any().exactOptional(),
                            advancedSettings: z.any().exactOptional(),
                            responseMapping: z.any().exactOptional(),
                            credentialsId: z.any().exactOptional(),
                            baseUrl: z.any().exactOptional(),
                            apiVersion: z.any().exactOptional(),
                          }),
                          CreateImageSchema,
                          CreateSpeechSchema,
                        ])
                        .exactOptional(),
                    }),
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
                          variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          responseVariableMapping: z
                            .array(z.union([z.any(), z.null()]))
                            .exactOptional(),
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
                          variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          responseVariableMapping: z
                            .array(z.union([z.any(), z.null()]))
                            .exactOptional(),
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
                          variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          responseVariableMapping: z
                            .array(z.union([z.any(), z.null()]))
                            .exactOptional(),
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
                          variablesForTest: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          responseVariableMapping: z
                            .array(z.union([z.any(), z.null()]))
                            .exactOptional(),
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
          events: z.null(),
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
            whatsApp: z.any().exactOptional(),
            publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
            security: z
              .object({ allowedOrigins: z.array(z.string()).exactOptional() })
              .exactOptional(),
          }),
        }),
      ]),
      z.null(),
    ]),
    version: z
      .union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])])
      .meta({
        description:
          'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
      })
      .exactOptional(),
  }),
})

export const postV1TypebotsImportHandler = defineHandler({
  json: z.object({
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
                .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
  response: z.object({
    typebot: z.object({
      version: z.enum(['6', '6.1']),
      id: z.string(),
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
              z.union([
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('text'),
                  content: z
                    .object({
                      html: z.string().exactOptional(),
                      richText: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      plainText: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                ImageSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('video'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
                      height: z.any().exactOptional(),
                      aspectRatio: z.string().exactOptional(),
                      maxWidth: z.string().exactOptional(),
                      queryParamsStr: z.string().exactOptional(),
                      areControlsDisplayed: z.boolean().exactOptional(),
                      isAutoplayEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('embed'),
                  content: z
                    .object({
                      url: z.string().exactOptional(),
                      height: z.any().exactOptional(),
                      waitForEvent: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          name: z.string().exactOptional(),
                          saveDataInVariableId: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                AudioSchema,
              ]),
              z.union([
                TextInputSchema,
                EmailInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('number input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      labels: z
                        .object({
                          placeholder: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      min: z.any().exactOptional(),
                      max: z.any().exactOptional(),
                      step: z.any().exactOptional(),
                      locale: z
                        .string()
                        .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                        .exactOptional(),
                      style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                      currency: z.string().exactOptional(),
                      unit: z
                        .enum([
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
                        ])
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('rating input'),
                  options: z
                    .object({
                      variableId: z.string().exactOptional(),
                      buttonType: z
                        .union([z.literal('Icons'), z.literal('Numbers')])
                        .exactOptional(),
                      length: z.number().exactOptional(),
                      startsAt: z.any().exactOptional(),
                      labels: z
                        .object({
                          left: z.string().exactOptional(),
                          right: z.string().exactOptional(),
                          button: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      customIcon: z
                        .object({
                          isEnabled: z.boolean().exactOptional(),
                          svg: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      isOneClickSubmitEnabled: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('Google Analytics'),
                  options: z
                    .object({
                      trackingId: z.string().exactOptional(),
                      category: z.string().exactOptional(),
                      action: z.string().exactOptional(),
                      label: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                      sendTo: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('OpenAI'),
                  options: z
                    .union([
                      z.object({
                        task: z.any().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      z.object({
                        task: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        advancedSettings: z
                          .object({ temperature: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                      }),
                      CreateImageSchema,
                      CreateSpeechSchema,
                    ])
                    .exactOptional(),
                }),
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
                          queryParams: z.array(z.union([z.any(), z.null()])).exactOptional(),
                          headers: z.array(z.union([z.any(), z.null()])).exactOptional(),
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
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      AskAssistantSchema,
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Ask Model'),
                        model: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                        instructions: z.string().exactOptional(),
                        responseIdVariableId: z.string().exactOptional(),
                        fileSearchVectorStoreIds: z
                          .array(z.union([z.any(), z.null()]))
                          .exactOptional(),
                        fileSearchMaxNumResults: z.any().exactOptional(),
                        fileSearchScoreThreshold: z.any().exactOptional(),
                        webSearchEnabled: z.boolean().exactOptional(),
                        codeInterpreterEnabled: z.boolean().exactOptional(),
                        functions: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        baseUrl: z.string().exactOptional(),
                        apiVersion: z.string().exactOptional(),
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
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
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('dify-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        query: z.string().exactOptional(),
                        conversationVariableId: z.string().exactOptional(),
                        user: z.string().exactOptional(),
                        inputs: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        responseMapping: z.any().exactOptional(),
                      }),
                      QueryKnowledgeBaseSchema,
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('mistral'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ElevenlabsSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('anthropic'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create Chat Message'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        systemMessage: z.string().exactOptional(),
                        temperature: z.any().exactOptional(),
                        maxTokens: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Generate variables'),
                        model: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                        variablesToExtract: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('together-ai'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('open-router'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                NocodbSchema,
                SegmentSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('groq'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                ZendeskSchema,
                PosthogSchema,
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('perplexity'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('deepseek'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Create chat completion'),
                        model: z.string().exactOptional(),
                        messages: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        tools: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        temperature: z.any().exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
                z.object({
                  id: z.string(),
                  outgoingEdgeId: z.string().exactOptional(),
                  type: z.literal('blink'),
                  options: z
                    .union([
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.any().exactOptional(),
                      }),
                      GetUsersSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Send Feed Event'),
                        categoryId: z.string().exactOptional(),
                        ribbonColor: z.string().exactOptional(),
                        sections: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        allowComments: z.boolean().exactOptional(),
                        allowReactions: z.boolean().exactOptional(),
                        userIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        groupIds: z.array(z.union([z.any(), z.null()])).exactOptional(),
                        pushNotification: z
                          .object({ title: z.any().exactOptional(), text: z.any().exactOptional() })
                          .exactOptional(),
                        responseMapping: z.array(z.union([z.any(), z.null()])).exactOptional(),
                      }),
                      SendChatMessageSchema,
                      z.object({
                        credentialsId: z.string().exactOptional(),
                        action: z.literal('Redirect'),
                        url: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                }),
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
            .union([z.union([z.string(), z.array(z.union([z.string(), z.null()]))]), z.null()])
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
      selectedThemeTemplateId: z.union([z.string(), z.null()]),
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
        whatsApp: z.any().exactOptional(),
        publicShare: z.object({ isEnabled: z.boolean().exactOptional() }).exactOptional(),
        security: z.object({ allowedOrigins: z.array(z.string()).exactOptional() }).exactOptional(),
      }),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      icon: z.union([z.string(), z.null()]),
      folderId: z.union([z.string(), z.null()]),
      publicId: z.union([z.string(), z.null()]),
      customDomain: z.union([z.string(), z.null()]),
      workspaceId: z.string().min(1),
      resultsTablePreferences: z.union([
        z.object({
          columnsOrder: z.array(z.string()),
          columnsVisibility: z.record(z.string(), z.boolean()),
          columnsWidth: z.record(z.string(), z.number()),
        }),
        z.null(),
      ]),
      isArchived: z.boolean(),
      isClosed: z.boolean(),
      whatsAppCredentialsId: z.union([z.string(), z.null()]),
      riskLevel: z.union([z.number(), z.null()]),
      spaceId: z.union([z.string(), z.null()]),
    }),
  }),
})

export const getV1TypebotsTypebotIdWebhookBlocksHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  response: z.object({
    webhookBlocks: z.array(
      z.object({
        id: z.string(),
        type: z.enum(['Webhook', 'Zapier', 'Make.com', 'Pabbly']),
        label: z.string(),
        url: z.string().exactOptional(),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleHandler = defineHandler({
  param: z.object({ typebotId: z.string(), blockId: z.string() }),
  response: z.object({
    resultExample: z.record(z.string(), z.any()).meta({ description: 'Can contain any fields.' }),
  }),
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeHandler = defineHandler({
  param: z.object({ typebotId: z.string(), blockId: z.string() }),
  json: z.object({ url: z.string() }),
  response: z.object({ id: z.string(), url: z.union([z.string(), z.null()]) }),
})

export const postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeHandler = defineHandler({
  param: z.object({ typebotId: z.string(), blockId: z.string() }),
  response: z.object({ id: z.string(), url: z.union([z.string(), z.null()]) }),
})

export const getV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  query: z.object({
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
  response: z.object({
    results: z.array(
      z.object({
        id: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        typebotId: z.string(),
        variables: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            isSessionVariable: z.boolean().exactOptional(),
            value: z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
          }),
        ),
        isCompleted: z.boolean(),
        hasStarted: z.union([z.boolean(), z.null()]),
        isArchived: z.union([z.boolean(), z.null()]),
        lastChatSessionId: z.union([z.string(), z.null()]),
        answers: z.array(
          z.object({
            blockId: z.string(),
            content: z.string(),
            attachedFileUrls: z.array(z.string()).exactOptional(),
          }),
        ),
      }),
    ),
    nextCursor: z.union([z.number(), z.null()]).exactOptional(),
  }),
})

export const deleteV1TypebotsTypebotIdResultsHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  json: z.object({
    resultIds: z
      .string()
      .meta({
        description:
          'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
      })
      .exactOptional(),
  }),
  response: z.union([z.any(), z.any()]),
})

export const getV1TypebotsTypebotIdResultsResultIdHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
    resultId: z
      .string()
      .meta({
        description:
          'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
      }),
  }),
  response: z.object({
    result: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      typebotId: z.string(),
      variables: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          isSessionVariable: z.boolean().exactOptional(),
          value: z.union([z.string(), z.array(z.union([z.string(), z.null()]))]),
        }),
      ),
      isCompleted: z.boolean(),
      hasStarted: z.union([z.boolean(), z.null()]),
      isArchived: z.union([z.boolean(), z.null()]),
      lastChatSessionId: z.union([z.string(), z.null()]),
      answers: z.array(
        z.object({
          blockId: z.string(),
          content: z.string(),
          attachedFileUrls: z.array(z.string()).exactOptional(),
        }),
      ),
    }),
  }),
})

export const getV1TypebotsTypebotIdResultsResultIdTranscriptHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
    resultId: z
      .string()
      .meta({
        description:
          'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
      }),
  }),
  response: z.object({
    transcript: z.array(
      z.object({
        role: z.enum(['bot', 'user']),
        type: z.enum(['text', 'image', 'video', 'audio']),
        text: z.string().exactOptional(),
        image: z.string().exactOptional(),
        video: z.string().exactOptional(),
        audio: z.string().exactOptional(),
      }),
    ),
  }),
})

export const getV1TypebotsTypebotIdResultsResultIdLogsHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
    resultId: z.string(),
  }),
  response: z.object({
    logs: z.array(
      z.object({
        id: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        resultId: z.string(),
        status: z.string(),
        description: z.string(),
        details: z.union([z.string(), z.null()]),
        context: z.union([z.string(), z.null()]),
      }),
    ),
  }),
})

export const getV1ThemeTemplatesHandler = defineHandler({
  query: z.object({ workspaceId: z.string() }),
  response: z.object({
    themeTemplates: z.array(
      z.object({
        id: z.string(),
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
  }),
})

export const putV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: z.object({ themeTemplateId: z.string() }),
  json: z.object({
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
  response: z.object({
    themeTemplate: z.object({
      id: z.string(),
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
      workspaceId: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const deleteV1ThemeTemplatesThemeTemplateIdHandler = defineHandler({
  param: z.object({ themeTemplateId: z.string() }),
  json: z.object({ workspaceId: z.string() }),
  response: z.object({
    themeTemplate: z.object({
      id: z.string(),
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
      workspaceId: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const getV1TypebotsTypebotIdCollaboratorsHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  response: z.object({
    collaborators: z.array(
      z.object({
        type: z.enum(['READ', 'WRITE', 'FULL_ACCESS']),
        userId: z.string(),
        typebotId: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        user: z.object({
          name: z.union([z.string(), z.null()]),
          image: z.union([z.string(), z.null()]),
          email: z.union([z.string(), z.null()]),
        }),
      }),
    ),
  }),
})

export const getV1CustomDomainsHandler = defineHandler({
  query: z.object({ workspaceId: z.string() }),
  response: z.object({
    customDomains: z.array(
      z.object({ name: z.any().exactOptional(), createdAt: z.iso.datetime({ offset: true }) }),
    ),
  }),
})

export const postV1CustomDomainsHandler = defineHandler({
  json: z.object({ workspaceId: z.string(), name: z.string() }),
  response: z.object({
    customDomain: z.object({
      name: z.any().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }),
    }),
  }),
})

export const deleteV1CustomDomainsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ workspaceId: z.string() }),
  response: z.object({ message: z.literal('success') }),
})

export const getV1CustomDomainsNameVerifyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ workspaceId: z.string() }),
  response: z.object({
    status: z.enum([
      'Valid Configuration',
      'Invalid Configuration',
      'Domain Not Found',
      'Pending Verification',
      'Unknown Error',
    ]),
    domainJson: z.object({
      name: z.string(),
      apexName: z.string(),
      projectId: z.string(),
      redirect: z.union([z.string(), z.null()]),
      redirectStatusCode: z.union([z.number(), z.null()]),
      gitBranch: z.union([z.string(), z.null()]),
      updatedAt: z.union([z.number(), z.null()]),
      createdAt: z.union([z.number(), z.null()]),
      verified: z.boolean(),
      verification: z
        .array(
          z.object({ type: z.string(), domain: z.string(), value: z.string(), reason: z.string() }),
        )
        .exactOptional(),
    }),
  }),
})

export const getV1WhatsappPreviewWebhookHandler = defineHandler({
  query: z.object({ 'hub.challenge': z.string(), 'hub.verify_token': z.string() }),
  response: z.number(),
})

export const postV1WhatsappPreviewWebhookHandler = defineHandler({
  header: z.object({ 'x-hub-signature-256': z.string().exactOptional() }),
  json: z.string(),
  response: z.literal('Message received'),
})

export const postV1TypebotsTypebotIdWhatsappStartPreviewHandler = defineHandler({
  param: z.object({ typebotId: z.string() }),
  json: z.object({
    to: z.string().min(1),
    startFrom: z
      .union([
        z.object({ type: z.literal('group'), groupId: z.string() }),
        z.object({ type: z.literal('event'), eventId: z.string() }),
      ])
      .exactOptional(),
  }),
  response: z.object({ message: z.string() }),
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string() }),
  query: z.object({ workspaceId: z.string() }),
  response: z.object({
    folder: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      name: z.string(),
      parentFolderId: z.union([z.string(), z.null()]),
      workspaceId: z.string(),
    }),
  }),
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string() }),
  json: z.object({ workspaceId: z.string() }),
  response: z.object({
    folder: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      name: z.string(),
      parentFolderId: z.union([z.string(), z.null()]),
      workspaceId: z.string(),
    }),
  }),
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string() }),
  json: z.object({
    workspaceId: z.string(),
    folder: z.object({
      name: z.string().exactOptional(),
      parentFolderId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
  response: z.object({
    folder: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      name: z.string(),
      parentFolderId: z.union([z.string(), z.null()]),
      workspaceId: z.string(),
    }),
  }),
})

export const getV1FoldersHandler = defineHandler({
  query: z.object({ workspaceId: z.string(), parentFolderId: z.string().exactOptional() }),
  response: z.object({
    folders: z.array(
      z.object({ id: z.string(), name: z.string(), createdAt: z.iso.datetime({ offset: true }) }),
    ),
  }),
})

export const postV1FoldersHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .regex(/^[0-9a-z]+$/)
      .exactOptional(),
    folderName: z.string().exactOptional(),
    workspaceId: z.string(),
    parentFolderId: z.string().exactOptional(),
  }),
  response: z.object({
    folder: z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      name: z.string(),
      parentFolderId: z.union([z.string(), z.null()]),
      workspaceId: z.string(),
    }),
  }),
})

export const patchV1UsersMeHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    id: z.string(),
    name: z.union([z.string(), z.null()]),
    email: z.string(),
    image: z.union([z.string(), z.null()]),
    company: z.union([z.string(), z.null()]),
    createdAt: z.iso.datetime({ offset: true }),
    lastActivityAt: z.iso.datetime({ offset: true }),
    graphNavigation: z.union([z.enum(['MOUSE', 'TRACKPAD']), z.null()]),
    preferredAppAppearance: z.union([z.string(), z.null()]),
    displayedInAppNotifications: z.union([z.record(z.string(), z.boolean()), z.null()]),
    groupTitlesAutoGeneration: z.union([
      z.object({
        isEnabled: z.boolean().exactOptional(),
        provider: z.string().exactOptional(),
        credentialsId: z.string().exactOptional(),
        model: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
      }),
      z.null(),
    ]),
    preferredLanguage: z.union([z.string(), z.null()]),
    termsAcceptedAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
  }),
})

export const getV1UsersMeApiTokensHandler = defineHandler({
  response: z.object({
    apiTokens: z.array(
      z.object({ id: z.string(), name: z.string(), createdAt: z.iso.datetime({ offset: true }) }),
    ),
  }),
})

export const postV1UsersMeApiTokensHandler = defineHandler({
  json: z.object({ name: z.string() }),
  response: z.object({
    apiToken: z.object({
      id: z.string(),
      name: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      token: z.string(),
    }),
  }),
})

export const deleteV1UsersMeApiTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  response: z.object({
    apiToken: z.object({
      id: z.string(),
      name: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      token: z.string(),
      ownerId: z.string(),
    }),
  }),
})

export const postV1SessionsSessionIdContinueChatHandler = defineHandler({
  param: z.object({
    sessionId: z
      .string()
      .meta({ description: 'The session ID you got from the [startChat](./start-chat) response.' }),
  }),
  json: z.object({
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
    textBubbleContentFormat: z.enum(['richText', 'markdown']).default('richText').exactOptional(),
  }),
  response: z.object({
    lastMessageNewFormat: z
      .string()
      .meta({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      })
      .exactOptional(),
    messages: z.array(
      z.intersection(
        z.object({ id: z.string() }),
        z.union([
          z.object({
            type: z.literal('text'),
            content: z.union([
              z.object({ type: z.literal('richText'), richText: z.any().exactOptional() }),
              z.object({ type: z.literal('markdown'), markdown: z.string() }),
            ]),
          }),
          z.object({
            type: z.literal('image'),
            content: z.object({
              url: z.string().exactOptional(),
              clickLink: z
                .object({ url: z.string().exactOptional(), alt: z.string().exactOptional() })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('video'),
            content: z.object({
              url: z.string().exactOptional(),
              id: z.string().exactOptional(),
              type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
              height: z.any().exactOptional(),
              aspectRatio: z.string().exactOptional(),
              maxWidth: z.string().exactOptional(),
              queryParamsStr: z.string().exactOptional(),
              areControlsDisplayed: z.boolean().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('audio'),
            content: z.object({
              url: z.string().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('embed'),
            content: z.object({
              url: z.string().exactOptional(),
              height: z.any().exactOptional(),
              waitForEvent: z
                .object({
                  isEnabled: z.boolean().exactOptional(),
                  name: z.string().exactOptional(),
                  saveDataInVariableId: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('custom-embed'),
            content: z.object({
              url: z.string().exactOptional(),
              waitForEventFunction: z
                .object({ args: z.record(z.string(), z.any()), content: z.string() })
                .exactOptional(),
              initFunction: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            }),
          }),
        ]),
      ),
    ),
    input: z
      .intersection(
        z.union([
          z.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('number input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  labels: z
                    .object({
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  min: z.any().exactOptional(),
                  max: z.any().exactOptional(),
                  step: z.any().exactOptional(),
                  locale: z
                    .string()
                    .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                    .exactOptional(),
                  style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                  currency: z.string().exactOptional(),
                  unit: z
                    .enum([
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
                    ])
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('rating input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  buttonType: z.union([z.literal('Icons'), z.literal('Numbers')]).exactOptional(),
                  length: z.number().exactOptional(),
                  startsAt: z.any().exactOptional(),
                  labels: z
                    .object({
                      left: z.string().exactOptional(),
                      right: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  customIcon: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      svg: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  isOneClickSubmitEnabled: z.boolean().exactOptional(),
                })
                .exactOptional(),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          z.union([
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('choice input'),
              items: z.array(
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ]),
        ]),
        z.object({
          prefilledValue: z.string().exactOptional(),
          runtimeOptions: z
            .object({
              paymentIntentSecret: z.string(),
              amountLabel: z.string(),
              publicKey: z.string(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    clientSideActions: z
      .array(
        z.union([
          z.object({
            type: z.literal('scriptToExecute'),
            scriptToExecute: z.object({
              content: z.string(),
              isUnsafe: z
                .boolean()
                .meta({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                })
                .exactOptional(),
              isCode: z.boolean().exactOptional(),
              args: z.array(
                z.object({
                  id: z.string(),
                  value: z
                    .union([
                      z.union([
                        z.union([z.union([z.string(), z.number()]), z.boolean()]),
                        z.array(z.union([z.string(), z.null()])),
                      ]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('redirect'),
            redirect: z.object({
              url: z.string().exactOptional(),
              isNewTab: z.boolean().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('chatwoot'),
            chatwoot: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('googleAnalytics'),
            googleAnalytics: z.object({
              trackingId: z.string().exactOptional(),
              category: z.string().exactOptional(),
              action: z.string().exactOptional(),
              label: z.string().exactOptional(),
              value: z.any().exactOptional(),
              sendTo: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('wait'),
            wait: z.object({ secondsToWaitFor: z.number() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('setVariable'),
            setVariable: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: z.object({
              messages: z.array(
                z.object({
                  content: z.string().exactOptional(),
                  role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('httpRequestToExecute'),
            httpRequestToExecute: z.object({
              url: z.string(),
              headers: z.record(z.string(), z.string()).exactOptional(),
              body: z.any().exactOptional(),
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
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('startPropsToInject'),
            startPropsToInject: z.object({
              googleAnalyticsId: z.string().exactOptional(),
              pixelIds: z.array(z.string()).exactOptional(),
              gtmId: z.string().exactOptional(),
              customHeadCode: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('pixel'),
            pixel: z.union([
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.any().exactOptional(),
              }),
              LeadSchema,
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.literal('Custom'),
                name: z.string().exactOptional(),
              }),
            ]),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('stream'),
            stream: z.literal(true),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('codeToExecute'),
            codeToExecute: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('listenForWebhook'),
            room: z.string(),
            token: z.string(),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
        ]),
      )
      .meta({ description: 'Actions to execute on the client side' })
      .exactOptional(),
    logs: z
      .array(
        z.object({
          status: z.string().exactOptional(),
          description: z.string(),
          details: z.string().exactOptional(),
          context: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'Logs that were saved during the last execution' })
      .exactOptional(),
    dynamicTheme: z
      .object({
        hostAvatarUrl: z.string().exactOptional(),
        guestAvatarUrl: z.string().exactOptional(),
        backgroundUrl: z.string().exactOptional(),
      })
      .meta({
        description:
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
      })
      .exactOptional(),
    progress: z
      .number()
      .meta({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      })
      .exactOptional(),
  }),
})

export const postV1TypebotsTypebotIdPreviewStartChatHandler = defineHandler({
  param: z.object({
    typebotId: z
      .string()
      .meta({ description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)" }),
  }),
  json: z.object({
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
    textBubbleContentFormat: z.enum(['richText', 'markdown']).default('richText').exactOptional(),
  }),
  response: z.object({
    previewWebhookRoom: z
      .string()
      .meta({ description: 'Webhook channel for a preview, independent of its session ID.' })
      .exactOptional(),
    sessionId: z.string().meta({ description: 'To save and use for /continueChat requests.' }),
    typebot: z.object({
      id: z.string(),
      version: z.union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])]),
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
      }),
      publishedAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
    lastMessageNewFormat: z
      .string()
      .meta({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      })
      .exactOptional(),
    messages: z.array(
      z.intersection(
        z.object({ id: z.string() }),
        z.union([
          z.object({
            type: z.literal('text'),
            content: z.union([
              z.object({ type: z.literal('richText'), richText: z.any().exactOptional() }),
              z.object({ type: z.literal('markdown'), markdown: z.string() }),
            ]),
          }),
          z.object({
            type: z.literal('image'),
            content: z.object({
              url: z.string().exactOptional(),
              clickLink: z
                .object({ url: z.string().exactOptional(), alt: z.string().exactOptional() })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('video'),
            content: z.object({
              url: z.string().exactOptional(),
              id: z.string().exactOptional(),
              type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
              height: z.any().exactOptional(),
              aspectRatio: z.string().exactOptional(),
              maxWidth: z.string().exactOptional(),
              queryParamsStr: z.string().exactOptional(),
              areControlsDisplayed: z.boolean().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('audio'),
            content: z.object({
              url: z.string().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('embed'),
            content: z.object({
              url: z.string().exactOptional(),
              height: z.any().exactOptional(),
              waitForEvent: z
                .object({
                  isEnabled: z.boolean().exactOptional(),
                  name: z.string().exactOptional(),
                  saveDataInVariableId: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('custom-embed'),
            content: z.object({
              url: z.string().exactOptional(),
              waitForEventFunction: z
                .object({ args: z.record(z.string(), z.any()), content: z.string() })
                .exactOptional(),
              initFunction: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            }),
          }),
        ]),
      ),
    ),
    input: z
      .intersection(
        z.union([
          z.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('number input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  labels: z
                    .object({
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  min: z.any().exactOptional(),
                  max: z.any().exactOptional(),
                  step: z.any().exactOptional(),
                  locale: z
                    .string()
                    .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                    .exactOptional(),
                  style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                  currency: z.string().exactOptional(),
                  unit: z
                    .enum([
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
                    ])
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('rating input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  buttonType: z.union([z.literal('Icons'), z.literal('Numbers')]).exactOptional(),
                  length: z.number().exactOptional(),
                  startsAt: z.any().exactOptional(),
                  labels: z
                    .object({
                      left: z.string().exactOptional(),
                      right: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  customIcon: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      svg: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  isOneClickSubmitEnabled: z.boolean().exactOptional(),
                })
                .exactOptional(),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          z.union([
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('choice input'),
              items: z.array(
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ]),
        ]),
        z.object({
          prefilledValue: z.string().exactOptional(),
          runtimeOptions: z
            .object({
              paymentIntentSecret: z.string(),
              amountLabel: z.string(),
              publicKey: z.string(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    clientSideActions: z
      .array(
        z.union([
          z.object({
            type: z.literal('scriptToExecute'),
            scriptToExecute: z.object({
              content: z.string(),
              isUnsafe: z
                .boolean()
                .meta({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                })
                .exactOptional(),
              isCode: z.boolean().exactOptional(),
              args: z.array(
                z.object({
                  id: z.string(),
                  value: z
                    .union([
                      z.union([
                        z.union([z.union([z.string(), z.number()]), z.boolean()]),
                        z.array(z.union([z.string(), z.null()])),
                      ]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('redirect'),
            redirect: z.object({
              url: z.string().exactOptional(),
              isNewTab: z.boolean().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('chatwoot'),
            chatwoot: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('googleAnalytics'),
            googleAnalytics: z.object({
              trackingId: z.string().exactOptional(),
              category: z.string().exactOptional(),
              action: z.string().exactOptional(),
              label: z.string().exactOptional(),
              value: z.any().exactOptional(),
              sendTo: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('wait'),
            wait: z.object({ secondsToWaitFor: z.number() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('setVariable'),
            setVariable: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: z.object({
              messages: z.array(
                z.object({
                  content: z.string().exactOptional(),
                  role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('httpRequestToExecute'),
            httpRequestToExecute: z.object({
              url: z.string(),
              headers: z.record(z.string(), z.string()).exactOptional(),
              body: z.any().exactOptional(),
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
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('startPropsToInject'),
            startPropsToInject: z.object({
              googleAnalyticsId: z.string().exactOptional(),
              pixelIds: z.array(z.string()).exactOptional(),
              gtmId: z.string().exactOptional(),
              customHeadCode: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('pixel'),
            pixel: z.union([
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.any().exactOptional(),
              }),
              LeadSchema,
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.literal('Custom'),
                name: z.string().exactOptional(),
              }),
            ]),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('stream'),
            stream: z.literal(true),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('codeToExecute'),
            codeToExecute: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('listenForWebhook'),
            room: z.string(),
            token: z.string(),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
        ]),
      )
      .meta({ description: 'Actions to execute on the client side' })
      .exactOptional(),
    logs: z
      .array(
        z.object({
          status: z.string().exactOptional(),
          description: z.string(),
          details: z.string().exactOptional(),
          context: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'Logs that were saved during the last execution' })
      .exactOptional(),
    dynamicTheme: z
      .object({
        hostAvatarUrl: z.string().exactOptional(),
        guestAvatarUrl: z.string().exactOptional(),
        backgroundUrl: z.string().exactOptional(),
      })
      .meta({
        description:
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
      })
      .exactOptional(),
    progress: z
      .number()
      .meta({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      })
      .exactOptional(),
  }),
})

export const postV1TemplatesTemplateSlugPreviewStartChatHandler = defineHandler({
  param: z.object({ templateSlug: z.string() }),
  json: z.object({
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
    textBubbleContentFormat: z.enum(['richText', 'markdown']).default('richText').exactOptional(),
  }),
  response: z.object({
    previewWebhookRoom: z
      .string()
      .meta({ description: 'Webhook channel for a preview, independent of its session ID.' })
      .exactOptional(),
    sessionId: z.string().meta({ description: 'To save and use for /continueChat requests.' }),
    typebot: z.object({
      id: z.string(),
      version: z.union([z.enum(['3', '4', '5']), z.enum(['6', '6.1'])]),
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
      }),
      publishedAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
    lastMessageNewFormat: z
      .string()
      .meta({
        description:
          'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
      })
      .exactOptional(),
    messages: z.array(
      z.intersection(
        z.object({ id: z.string() }),
        z.union([
          z.object({
            type: z.literal('text'),
            content: z.union([
              z.object({ type: z.literal('richText'), richText: z.any().exactOptional() }),
              z.object({ type: z.literal('markdown'), markdown: z.string() }),
            ]),
          }),
          z.object({
            type: z.literal('image'),
            content: z.object({
              url: z.string().exactOptional(),
              clickLink: z
                .object({ url: z.string().exactOptional(), alt: z.string().exactOptional() })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('video'),
            content: z.object({
              url: z.string().exactOptional(),
              id: z.string().exactOptional(),
              type: z.enum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']).exactOptional(),
              height: z.any().exactOptional(),
              aspectRatio: z.string().exactOptional(),
              maxWidth: z.string().exactOptional(),
              queryParamsStr: z.string().exactOptional(),
              areControlsDisplayed: z.boolean().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('audio'),
            content: z.object({
              url: z.string().exactOptional(),
              isAutoplayEnabled: z.boolean().exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('embed'),
            content: z.object({
              url: z.string().exactOptional(),
              height: z.any().exactOptional(),
              waitForEvent: z
                .object({
                  isEnabled: z.boolean().exactOptional(),
                  name: z.string().exactOptional(),
                  saveDataInVariableId: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          }),
          z.object({
            type: z.literal('custom-embed'),
            content: z.object({
              url: z.string().exactOptional(),
              waitForEventFunction: z
                .object({ args: z.record(z.string(), z.any()), content: z.string() })
                .exactOptional(),
              initFunction: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            }),
          }),
        ]),
      ),
    ),
    input: z
      .intersection(
        z.union([
          z.union([
            TextInputSchema,
            ChoiceInputSchema,
            EmailInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('number input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  labels: z
                    .object({
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  min: z.any().exactOptional(),
                  max: z.any().exactOptional(),
                  step: z.any().exactOptional(),
                  locale: z
                    .string()
                    .regex(/^[a-z]{2}(-[A-Z]{2})?$/)
                    .exactOptional(),
                  style: z.enum(['decimal', 'currency', 'percent', 'unit']).exactOptional(),
                  currency: z.string().exactOptional(),
                  unit: z
                    .enum([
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
                    ])
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            UrlInputSchema,
            PhoneNumberInputSchema,
            DateInputSchema,
            TimeInputSchema,
            PaymentInputSchema,
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('rating input'),
              options: z
                .object({
                  variableId: z.string().exactOptional(),
                  buttonType: z.union([z.literal('Icons'), z.literal('Numbers')]).exactOptional(),
                  length: z.number().exactOptional(),
                  startsAt: z.any().exactOptional(),
                  labels: z
                    .object({
                      left: z.string().exactOptional(),
                      right: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  customIcon: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      svg: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  isOneClickSubmitEnabled: z.boolean().exactOptional(),
                })
                .exactOptional(),
            }),
            FileInputSchema,
            PictureChoiceInputSchema,
            CardsSchema,
          ]),
          z.union([
            z.object({
              id: z.string(),
              outgoingEdgeId: z.string().exactOptional(),
              type: z.literal('choice input'),
              items: z.array(
                z.object({
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  content: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      placeholder: z.string().exactOptional(),
                      button: z.string().exactOptional(),
                      clear: z.string().exactOptional(),
                      skip: z.string().exactOptional(),
                      success: z
                        .object({
                          single: z.string().exactOptional(),
                          multiple: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  allowedFileTypes: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      types: z.array(z.string()).exactOptional(),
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
                  id: z.string(),
                  blockId: z.string().exactOptional(),
                  outgoingEdgeId: z.string().exactOptional(),
                  pictureSrc: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  displayCondition: z
                    .object({
                      isEnabled: z.boolean().exactOptional(),
                      condition: z
                        .object({
                          logicalOperator: z.enum(['OR', 'AND']).exactOptional(),
                          comparisons: z
                            .array(
                              z.object({
                                id: z.any().exactOptional(),
                                variableId: z.any().exactOptional(),
                                comparisonOperator: z.any().exactOptional(),
                                value: z.any().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
                      isEnabled: z.boolean().exactOptional(),
                      titlesVariableId: z.string().exactOptional(),
                      descriptionsVariableId: z.string().exactOptional(),
                      pictureSrcsVariableId: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ]),
        ]),
        z.object({
          prefilledValue: z.string().exactOptional(),
          runtimeOptions: z
            .object({
              paymentIntentSecret: z.string(),
              amountLabel: z.string(),
              publicKey: z.string(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    clientSideActions: z
      .array(
        z.union([
          z.object({
            type: z.literal('scriptToExecute'),
            scriptToExecute: z.object({
              content: z.string(),
              isUnsafe: z
                .boolean()
                .meta({
                  description:
                    'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                })
                .exactOptional(),
              isCode: z.boolean().exactOptional(),
              args: z.array(
                z.object({
                  id: z.string(),
                  value: z
                    .union([
                      z.union([
                        z.union([z.union([z.string(), z.number()]), z.boolean()]),
                        z.array(z.union([z.string(), z.null()])),
                      ]),
                      z.null(),
                    ])
                    .exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('redirect'),
            redirect: z.object({
              url: z.string().exactOptional(),
              isNewTab: z.boolean().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('chatwoot'),
            chatwoot: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('googleAnalytics'),
            googleAnalytics: z.object({
              trackingId: z.string().exactOptional(),
              category: z.string().exactOptional(),
              action: z.string().exactOptional(),
              label: z.string().exactOptional(),
              value: z.any().exactOptional(),
              sendTo: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('wait'),
            wait: z.object({ secondsToWaitFor: z.number() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('setVariable'),
            setVariable: z.object({
              scriptToExecute: z.object({
                content: z.string(),
                isUnsafe: z
                  .boolean()
                  .meta({
                    description:
                      'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                  })
                  .exactOptional(),
                isCode: z.boolean().exactOptional(),
                args: z.array(
                  z.object({
                    id: z.string(),
                    value: z
                      .union([
                        z.union([
                          z.union([z.union([z.any(), z.any()]), z.boolean()]),
                          z.array(z.union([z.string(), z.null()])),
                        ]),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                ),
              }),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('streamOpenAiChatCompletion'),
            streamOpenAiChatCompletion: z.object({
              messages: z.array(
                z.object({
                  content: z.string().exactOptional(),
                  role: z.enum(['system', 'user', 'assistant']).exactOptional(),
                }),
              ),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('httpRequestToExecute'),
            httpRequestToExecute: z.object({
              url: z.string(),
              headers: z.record(z.string(), z.string()).exactOptional(),
              body: z.any().exactOptional(),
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
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('startPropsToInject'),
            startPropsToInject: z.object({
              googleAnalyticsId: z.string().exactOptional(),
              pixelIds: z.array(z.string()).exactOptional(),
              gtmId: z.string().exactOptional(),
              customHeadCode: z.string().exactOptional(),
            }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('pixel'),
            pixel: z.union([
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.any().exactOptional(),
              }),
              LeadSchema,
              z.object({
                pixelId: z.string().exactOptional(),
                isInitSkip: z.boolean().exactOptional(),
                params: z
                  .array(
                    z.object({
                      id: z.string(),
                      key: z.string().exactOptional(),
                      value: z.any().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                eventType: z.literal('Custom'),
                name: z.string().exactOptional(),
              }),
            ]),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('stream'),
            stream: z.literal(true),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('codeToExecute'),
            codeToExecute: z.object({ args: z.record(z.string(), z.any()), content: z.string() }),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
          z.object({
            type: z.literal('listenForWebhook'),
            room: z.string(),
            token: z.string(),
            lastBubbleBlockId: z.string().exactOptional(),
            expectsDedicatedReply: z.boolean().exactOptional(),
          }),
        ]),
      )
      .meta({ description: 'Actions to execute on the client side' })
      .exactOptional(),
    logs: z
      .array(
        z.object({
          status: z.string().exactOptional(),
          description: z.string(),
          details: z.string().exactOptional(),
          context: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'Logs that were saved during the last execution' })
      .exactOptional(),
    dynamicTheme: z
      .object({
        hostAvatarUrl: z.string().exactOptional(),
        guestAvatarUrl: z.string().exactOptional(),
        backgroundUrl: z.string().exactOptional(),
      })
      .meta({
        description:
          'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
      })
      .exactOptional(),
    progress: z
      .number()
      .meta({
        description:
          'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
      })
      .exactOptional(),
  }),
})

export const getV1BillingUsageHandler = defineHandler({
  query: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({ totalChatsUsed: z.number(), resetsAt: z.iso.datetime({ offset: true }) }),
})

export const getV1BillingInvoicesHandler = defineHandler({
  query: z.object({
    workspaceId: z
      .string()
      .meta({
        description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
      }),
  }),
  response: z.object({
    invoices: z.array(
      z.object({
        id: z.string(),
        url: z.string(),
        amount: z.number(),
        currency: z.string(),
        date: z.union([z.number(), z.null()]),
      }),
    ),
  }),
})

export const getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameHandler = defineHandler({
  param: z.object({
    typebotId: z.string(),
    resultId: z.string(),
    blockId: z.string(),
    fileName: z.string(),
  }),
})

export const getTypebotsTypebotIdWhatsappMediaMediaIdHandler = defineHandler({
  param: z.object({ typebotId: z.string(), mediaId: z.string() }),
})

export const getTypebotsTypebotIdWhatsappMediaPreviewMediaIdHandler = defineHandler({
  param: z.object({ typebotId: z.string(), mediaId: z.string() }),
})

export const postEmailsUnsubscribeHandler = defineHandler({
  query: z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
  response: z.object({ message: z.string() }),
})

export const postEmailsUnsubscribeResubscribeHandler = defineHandler({
  query: z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
  response: z.object({
    status: z.enum(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
  }),
})

export const postMockFailHandler = defineHandler({ response: z.union([z.any(), z.any()]) })

export const postMockMirrorBodyHandler = defineHandler({ response: z.union([z.any(), z.any()]) })

export const getS3PrivateRestHandler = defineHandler({ param: z.object({ rest: z.string() }) })

export const postV3GenerateUploadUrlHandler = defineHandler({
  json: z.object({
    sessionId: z.string(),
    blockId: z.string(),
    fileName: z.string(),
    fileType: z.string().exactOptional(),
    fileSize: z.number().exactOptional(),
  }),
  response: z.object({
    presignedUrl: z.string(),
    formData: z.record(z.string(), z.string()),
    fileType: z.string().exactOptional(),
    maxFileSize: z.number().exactOptional(),
    fileUrl: z.string(),
  }),
})

export const getCredentialsGoogleSheetsConsentUrlHandler = defineHandler({
  query: z.object({
    redirectUrl: z.string().exactOptional(),
    workspaceId: z.string(),
    typebotId: z.string().exactOptional(),
    blockId: z.string().exactOptional(),
  }),
})

export const getCredentialsGoogleSheetsCallbackHandler = defineHandler({
  query: z.object({ code: z.string(), state: z.string() }),
})

export const postResendWebhookHandler = defineHandler({
  header: z.object({
    'svix-id': z.string(),
    'svix-timestamp': z.string(),
    'svix-signature': z.string(),
  }),
  json: z.string(),
  response: z.object({ message: z.string() }),
})

export const getBlockTypeOauthAuthorizeHandler = defineHandler({
  param: z.object({ blockType: z.string() }),
  query: z.object({ clientId: z.string().exactOptional(), state: z.string().exactOptional() }),
})

export const postStripeWebhookHandler = defineHandler({
  header: z.object({ 'stripe-signature': z.string() }),
  json: z.string(),
  response: z.object({ message: z.string() }),
})
