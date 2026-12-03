import * as z from 'zod'

export const StartSchema = z
  .object({
    id: z.string(),
    outgoingEdgeId: z.string().exactOptional(),
    type: z.literal('start'),
    label: z.string(),
  })
  .meta({ ref: 'Start' })

export type Start = z.infer<typeof StartSchema>

export const TextSchema = z
  .object({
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
  .meta({ ref: 'Text' })

export type Text = z.infer<typeof TextSchema>

export const ImageSchema = z
  .object({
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
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const VideoSchema = z
  .object({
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
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const EmbedSchema = z
  .object({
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
  .meta({ ref: 'Embed' })

export type Embed = z.infer<typeof EmbedSchema>

export const AudioSchema = z
  .object({
    id: z.string(),
    outgoingEdgeId: z.string().exactOptional(),
    type: z.literal('audio'),
    content: z
      .object({ url: z.string().exactOptional(), isAutoplayEnabled: z.boolean().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Audio' })

export type Audio = z.infer<typeof AudioSchema>

export const TextInputSchema = z
  .object({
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
  .meta({ ref: 'TextInput' })

export type TextInput = z.infer<typeof TextInputSchema>

export const EmailInputSchema = z
  .object({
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
  .meta({ ref: 'EmailInput' })

export type EmailInput = z.infer<typeof EmailInputSchema>

export const NumberInputSchema = z
  .object({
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
  .meta({ ref: 'NumberInput' })

export type NumberInput = z.infer<typeof NumberInputSchema>

export const UrlInputSchema = z
  .object({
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
  .meta({ ref: 'UrlInput' })

export type UrlInput = z.infer<typeof UrlInputSchema>

export const PhoneNumberInputSchema = z
  .object({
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
  .meta({ ref: 'PhoneNumberInput' })

export type PhoneNumberInput = z.infer<typeof PhoneNumberInputSchema>

export const DateInputSchema = z
  .object({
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
  .meta({ ref: 'DateInput' })

export type DateInput = z.infer<typeof DateInputSchema>

export const TimeInputSchema = z
  .object({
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
  .meta({ ref: 'TimeInput' })

export type TimeInput = z.infer<typeof TimeInputSchema>

export const PaymentInputSchema = z
  .object({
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
  .meta({ ref: 'PaymentInput' })

export type PaymentInput = z.infer<typeof PaymentInputSchema>

export const RatingInputSchema = z
  .object({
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
  .meta({ ref: 'RatingInput' })

export type RatingInput = z.infer<typeof RatingInputSchema>

export const CardsSchema = z
  .object({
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
  .meta({ ref: 'Cards' })

export type Cards = z.infer<typeof CardsSchema>

export const ChoiceInputSchema = z
  .object({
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
  .meta({ ref: 'ChoiceInput' })

export type ChoiceInput = z.infer<typeof ChoiceInputSchema>

export const FileInputSchema = z
  .object({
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
  .meta({ ref: 'FileInput' })

export type FileInput = z.infer<typeof FileInputSchema>

export const PictureChoiceInputSchema = z
  .object({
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
  .meta({ ref: 'PictureChoiceInput' })

export type PictureChoiceInput = z.infer<typeof PictureChoiceInputSchema>

export const CodeSchema = z
  .object({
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
  .meta({ ref: 'Code' })

export type Code = z.infer<typeof CodeSchema>

export const RedirectSchema = z
  .object({
    id: z.string(),
    outgoingEdgeId: z.string().exactOptional(),
    type: z.literal('Redirect'),
    options: z
      .object({ url: z.string().exactOptional(), isNewTab: z.boolean().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Redirect' })

export type Redirect = z.infer<typeof RedirectSchema>

export const CustomSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    expressionToEvaluate: z.string().exactOptional(),
    isCode: z.boolean().exactOptional(),
    expressionDescription: z.string().exactOptional(),
    saveErrorInVariableId: z.string().exactOptional(),
    type: z.literal('Custom'),
  })
  .meta({ ref: 'Custom' })

export type Custom = z.infer<typeof CustomSchema>

export const NowSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
    timeZone: z.string().exactOptional(),
  })
  .meta({ ref: 'Now' })

export type Now = z.infer<typeof NowSchema>

export const TodaySchema = z
  .object({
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
  .meta({ ref: 'Today' })

export type Today = z.infer<typeof TodaySchema>

export const MapItemWithSameIndexSchema = z
  .object({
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
  .meta({ ref: 'MapItemWithSameIndex' })

export type MapItemWithSameIndex = z.infer<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.literal('Append value(s)'),
    item: z.string().exactOptional(),
  })
  .meta({ ref: 'AppendValues' })

export type AppendValues = z.infer<typeof AppendValuesSchema>

export const PopSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.enum(['Pop', 'Shift']),
    saveItemInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'Pop' })

export type Pop = z.infer<typeof PopSchema>

export const SetVariableSchema = z
  .object({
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
  .meta({ ref: 'SetVariable' })

export type SetVariable = z.infer<typeof SetVariableSchema>

export const TypebotLinkSchema = z
  .object({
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
  .meta({ ref: 'TypebotLink' })

export type TypebotLink = z.infer<typeof TypebotLinkSchema>

export const WaitSchema = z
  .object({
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
  .meta({ ref: 'Wait' })

export type Wait = z.infer<typeof WaitSchema>

export const JumpSchema = z
  .object({
    id: z.string(),
    outgoingEdgeId: z.string().exactOptional(),
    type: z.literal('Jump'),
    options: z
      .object({ groupId: z.string().exactOptional(), blockId: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Jump' })

export type Jump = z.infer<typeof JumpSchema>

export const ReturnSchema = z
  .object({ id: z.string(), outgoingEdgeId: z.string().exactOptional(), type: z.literal('Return') })
  .meta({ ref: 'Return' })

export type Return = z.infer<typeof ReturnSchema>

export const ConditionSchema = z
  .object({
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
  .meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const AbTestSchema = z
  .object({
    id: z.string(),
    outgoingEdgeId: z.string().exactOptional(),
    type: z.literal('AB test'),
    items: z.tuple([
      z.object({
        id: z.string(),
        outgoingEdgeId: z.string().exactOptional(),
        path: z.literal('a'),
      }),
      z.object({
        id: z.string(),
        outgoingEdgeId: z.string().exactOptional(),
        path: z.literal('b'),
      }),
    ]),
    options: z.object({ aPercent: z.number().min(0).max(100).exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'AbTest' })

export type AbTest = z.infer<typeof AbTestSchema>

export const WebhookSchema = z
  .object({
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
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const ChatwootSchema = z
  .object({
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
  .meta({ ref: 'Chatwoot' })

export type Chatwoot = z.infer<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = z
  .object({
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
  .meta({ ref: 'GoogleAnalytics' })

export type GoogleAnalytics = z.infer<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = z
  .object({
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
  .meta({ ref: 'CreateChatCompletion' })

export type CreateChatCompletion = z.infer<typeof CreateChatCompletionSchema>

export const CreateImageSchema = z
  .object({
    task: z.literal('Create image'),
    prompt: z.string().exactOptional(),
    advancedOptions: z.object({
      size: z.enum(['256x256', '512x512', '1024x1024']).exactOptional(),
    }),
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
  .meta({ ref: 'CreateImage' })

export type CreateImage = z.infer<typeof CreateImageSchema>

export const CreateSpeechSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    baseUrl: z.string().exactOptional(),
    apiVersion: z.string().exactOptional(),
    task: z.literal('Create speech'),
    model: z.string().exactOptional(),
    input: z.string().exactOptional(),
    voice: z.enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']).exactOptional(),
    saveUrlInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateSpeech' })

export type CreateSpeech = z.infer<typeof CreateSpeechSchema>

export const OpenaiSchema = z
  .object({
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
  .meta({ ref: 'Openai' })

export type Openai = z.infer<typeof OpenaiSchema>

export const EmailSchema = z
  .object({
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
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const LeadSchema = z
  .object({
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
  .meta({ ref: 'Lead' })

export type Lead = z.infer<typeof LeadSchema>

export const PixelSchema = z
  .object({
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
  .meta({ ref: 'Pixel' })

export type Pixel = z.infer<typeof PixelSchema>

export const GetDataFromSheetSchema = z
  .object({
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
  .meta({ ref: 'GetDataFromSheet' })

export type GetDataFromSheet = z.infer<typeof GetDataFromSheetSchema>

export const InsertARowSchema = z
  .object({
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
  .meta({ ref: 'InsertARow' })

export type InsertARow = z.infer<typeof InsertARowSchema>

export const UpdateARowSchema = z
  .object({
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
  .meta({ ref: 'UpdateARow' })

export type UpdateARow = z.infer<typeof UpdateARowSchema>

export const GoogleSheetsSchema = z
  .object({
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
  .meta({ ref: 'GoogleSheets' })

export type GoogleSheets = z.infer<typeof GoogleSheetsSchema>

export const MakeComSchema = z
  .object({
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
  })
  .meta({ ref: 'Make.com' })

export type MakeCom = z.infer<typeof MakeComSchema>

export const PabblySchema = z
  .object({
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
  })
  .meta({ ref: 'Pabbly' })

export type Pabbly = z.infer<typeof PabblySchema>

export const ZapierSchema = z
  .object({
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
  })
  .meta({ ref: 'Zapier' })

export type Zapier = z.infer<typeof ZapierSchema>

export const AskAssistantSchema = z
  .object({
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
  .meta({ ref: 'AskAssistant' })

export type AskAssistant = z.infer<typeof AskAssistantSchema>

export const AskModelSchema = z
  .object({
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
  .meta({ ref: 'AskModel' })

export type AskModel = z.infer<typeof AskModelSchema>

export const GenerateVariablesSchema = z
  .object({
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
  .meta({ ref: 'GenerateVariables' })

export type GenerateVariables = z.infer<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = z
  .object({
    baseUrl: z.string().exactOptional(),
    apiVersion: z.string().exactOptional(),
    credentialsId: z.string().exactOptional(),
    action: z.literal('Create transcription'),
    url: z.string().exactOptional(),
    model: z.string().exactOptional(),
    prompt: z.string().exactOptional(),
    transcriptionVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateTranscription' })

export type CreateTranscription = z.infer<typeof CreateTranscriptionSchema>

export const BookEventSchema = z
  .object({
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
      .array(
        z.object({ questionId: z.string().exactOptional(), value: z.string().exactOptional() }),
      )
      .exactOptional(),
    saveBookedDateInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'BookEvent' })

export type BookEvent = z.infer<typeof BookEventSchema>

export const CalComSchema = z
  .object({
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
  .meta({ ref: 'CalCom' })

export type CalCom = z.infer<typeof CalComSchema>

export const SendMessageSchema = z
  .object({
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
  .meta({ ref: 'SendMessage' })

export type SendMessage = z.infer<typeof SendMessageSchema>

export const ChatNodeSchema = z
  .object({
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
  .meta({ ref: 'ChatNode' })

export type ChatNode = z.infer<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Generate a QR Code'),
    data: z.string().exactOptional(),
    saveUrlInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'GenerateAQrCode' })

export type GenerateAQrCode = z.infer<typeof GenerateAQrCodeSchema>

export const QrCodeSchema = z
  .object({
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
  .meta({ ref: 'QrCode' })

export type QrCode = z.infer<typeof QrCodeSchema>

export const CreateChatMessageSchema = z
  .object({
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
  .meta({ ref: 'CreateChatMessage' })

export type CreateChatMessage = z.infer<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = z
  .object({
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
  .meta({ ref: 'QueryKnowledgeBase' })

export type QueryKnowledgeBase = z.infer<typeof QueryKnowledgeBaseSchema>

export const DifyAiSchema = z
  .object({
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
  .meta({ ref: 'DifyAi' })

export type DifyAi = z.infer<typeof DifyAiSchema>

export const MistralSchema = z
  .object({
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
  .meta({ ref: 'Mistral' })

export type Mistral = z.infer<typeof MistralSchema>

export const ConvertTextToSpeechSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Convert text to speech'),
    text: z.string().exactOptional(),
    voiceId: z.string().exactOptional(),
    modelId: z.string().exactOptional(),
    saveUrlInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'ConvertTextToSpeech' })

export type ConvertTextToSpeech = z.infer<typeof ConvertTextToSpeechSchema>

export const ElevenlabsSchema = z
  .object({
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
  .meta({ ref: 'Elevenlabs' })

export type Elevenlabs = z.infer<typeof ElevenlabsSchema>

export const AnthropicSchema = z
  .object({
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
  .meta({ ref: 'Anthropic' })

export type Anthropic = z.infer<typeof AnthropicSchema>

export const TogetherAiSchema = z
  .object({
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
  .meta({ ref: 'TogetherAi' })

export type TogetherAi = z.infer<typeof TogetherAiSchema>

export const OpenRouterSchema = z
  .object({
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
  .meta({ ref: 'OpenRouter' })

export type OpenRouter = z.infer<typeof OpenRouterSchema>

export const SearchRecordsSchema = z
  .object({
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
  .meta({ ref: 'SearchRecords' })

export type SearchRecords = z.infer<typeof SearchRecordsSchema>

export const CreateRecordSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Create Record'),
    tableId: z.string().exactOptional(),
    fields: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateRecord' })

export type CreateRecord = z.infer<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = z
  .object({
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
  .meta({ ref: 'UpdateExistingRecord' })

export type UpdateExistingRecord = z.infer<typeof UpdateExistingRecordSchema>

export const NocodbSchema = z
  .object({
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
  .meta({ ref: 'Nocodb' })

export type Nocodb = z.infer<typeof NocodbSchema>

export const AliasSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Alias'),
    userId: z.string().exactOptional(),
    previousId: z.string().exactOptional(),
  })
  .meta({ ref: 'Alias' })

export type Alias = z.infer<typeof AliasSchema>

export const IdentifyUserSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Identify User'),
    userId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    traits: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'IdentifyUser' })

export type IdentifyUser = z.infer<typeof IdentifyUserSchema>

export const PageSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Page'),
    userId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    category: z.string().exactOptional(),
    properties: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const TrackSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Track'),
    eventName: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    properties: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'Track' })

export type Track = z.infer<typeof TrackSchema>

export const SegmentSchema = z
  .object({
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
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const GroqSchema = z
  .object({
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
  .meta({ ref: 'Groq' })

export type Groq = z.infer<typeof GroqSchema>

export const OpenWebWidgetSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Open Web Widget'),
    userId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    webWidgetKey: z.string().exactOptional(),
  })
  .meta({ ref: 'OpenWebWidget' })

export type OpenWebWidget = z.infer<typeof OpenWebWidgetSchema>

export const ZendeskSchema = z
  .object({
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
  .meta({ ref: 'Zendesk' })

export type Zendesk = z.infer<typeof ZendeskSchema>

export const CaptureSchema = z
  .object({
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
  .meta({ ref: 'Capture' })

export type Capture = z.infer<typeof CaptureSchema>

export const IdentifyGroupSchema = z
  .object({
    credentialsId: z.string().exactOptional(),
    action: z.literal('Identify Group'),
    distinctId: z.string().exactOptional(),
    groupType: z.string().exactOptional(),
    groupKey: z.string().exactOptional(),
    properties: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'IdentifyGroup' })

export type IdentifyGroup = z.infer<typeof IdentifyGroupSchema>

export const PosthogSchema = z
  .object({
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
  .meta({ ref: 'Posthog' })

export type Posthog = z.infer<typeof PosthogSchema>

export const PerplexitySchema = z
  .object({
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
  .meta({ ref: 'Perplexity' })

export type Perplexity = z.infer<typeof PerplexitySchema>

export const DeepseekSchema = z
  .object({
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
  .meta({ ref: 'Deepseek' })

export type Deepseek = z.infer<typeof DeepseekSchema>

export const EmployeeIdSchema = z
  .object({ type: z.literal('Employee ID'), employeeId: z.string().exactOptional() })
  .meta({ ref: 'EmployeeId' })

export type EmployeeId = z.infer<typeof EmployeeIdSchema>

export const GetUsersSchema = z
  .object({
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
  .meta({ ref: 'GetUsers' })

export type GetUsers = z.infer<typeof GetUsersSchema>

export const SendFeedEventSchema = z
  .object({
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
  .meta({ ref: 'SendFeedEvent' })

export type SendFeedEvent = z.infer<typeof SendFeedEventSchema>

export const SendChatMessageSchema = z
  .object({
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
  .meta({ ref: 'SendChatMessage' })

export type SendChatMessage = z.infer<typeof SendChatMessageSchema>

export const BlinkSchema = z
  .object({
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
  .meta({ ref: 'Blink' })

export type Blink = z.infer<typeof BlinkSchema>

export const SendEmailSchema = z
  .object({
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
  .meta({ ref: 'SendEmail' })

export type SendEmail = z.infer<typeof SendEmailSchema>

export const GmailSchema = z
  .object({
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
  .meta({ ref: 'Gmail' })

export type Gmail = z.infer<typeof GmailSchema>

export const GoogleSchema = z
  .object({ type: z.literal('Google'), family: z.string().exactOptional() })
  .meta({ ref: 'Google' })

export type Google = z.infer<typeof GoogleSchema>

export const V6Schema = z
  .object({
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
  .meta({ ref: 'V6' })

export type V6 = z.infer<typeof V6Schema>

export const V61Schema = z
  .object({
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
  .meta({ ref: 'V6.1' })

export type V61 = z.infer<typeof V61Schema>

export const YesterdaySchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
    timeZone: z.string().exactOptional(),
  })
  .meta({ ref: 'Yesterday' })

export type Yesterday = z.infer<typeof YesterdaySchema>

export const TomorrowSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.enum(['Now', 'Yesterday', 'Tomorrow']),
    timeZone: z.string().exactOptional(),
  })
  .meta({ ref: 'Tomorrow' })

export type Tomorrow = z.infer<typeof TomorrowSchema>

export const MomentOfTheDaySchema = z
  .object({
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
  .meta({ ref: 'MomentOfTheDay' })

export type MomentOfTheDay = z.infer<typeof MomentOfTheDaySchema>

export const EmptySchema = z
  .object({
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
  .meta({ ref: 'Empty' })

export type Empty = z.infer<typeof EmptySchema>

export const EnvironmentNameSchema = z
  .object({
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
  .meta({ ref: 'EnvironmentName' })

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const UserIdSchema = z
  .object({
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
  .meta({ ref: 'UserId' })

export type UserId = z.infer<typeof UserIdSchema>

export const ResultIdSchema = z
  .object({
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
  .meta({ ref: 'ResultId' })

export type ResultId = z.infer<typeof ResultIdSchema>

export const RandomIdSchema = z
  .object({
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
  .meta({ ref: 'RandomId' })

export type RandomId = z.infer<typeof RandomIdSchema>

export const PhoneNumberSchema = z
  .object({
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
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ContactNameSchema = z
  .object({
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
  .meta({ ref: 'ContactName' })

export type ContactName = z.infer<typeof ContactNameSchema>

export const TranscriptSchema = z
  .object({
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
  .meta({ ref: 'Transcript' })

export type Transcript = z.infer<typeof TranscriptSchema>

export const ReferralClickIdSchema = z
  .object({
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
  .meta({ ref: 'ReferralClickId' })

export type ReferralClickId = z.infer<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = z
  .object({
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
  .meta({ ref: 'ReferralSourceId' })

export type ReferralSourceId = z.infer<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = z
  .object({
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
  .meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const ShiftSchema = z
  .object({
    variableId: z.string().exactOptional(),
    isExecutedOnClient: z.boolean().exactOptional(),
    type: z.enum(['Pop', 'Shift']),
    saveItemInVariableId: z.string().exactOptional(),
  })
  .meta({ ref: 'Shift' })

export type Shift = z.infer<typeof ShiftSchema>

export const ContactSchema = z
  .object({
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
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const CompleteregistrationSchema = z
  .object({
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
  .meta({ ref: 'Completeregistration' })

export type Completeregistration = z.infer<typeof CompleteregistrationSchema>

export const ScheduleSchema = z
  .object({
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
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const SubmitapplicationSchema = z
  .object({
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
  .meta({ ref: 'Submitapplication' })

export type Submitapplication = z.infer<typeof SubmitapplicationSchema>

export const ViewcontentSchema = z
  .object({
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
  .meta({ ref: 'Viewcontent' })

export type Viewcontent = z.infer<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = z
  .object({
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
  .meta({ ref: 'Addpaymentinfo' })

export type Addpaymentinfo = z.infer<typeof AddpaymentinfoSchema>

export const AddtocartSchema = z
  .object({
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
  .meta({ ref: 'Addtocart' })

export type Addtocart = z.infer<typeof AddtocartSchema>

export const AddtowishlistSchema = z
  .object({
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
  .meta({ ref: 'Addtowishlist' })

export type Addtowishlist = z.infer<typeof AddtowishlistSchema>

export const CustomizeproductSchema = z
  .object({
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
  .meta({ ref: 'Customizeproduct' })

export type Customizeproduct = z.infer<typeof CustomizeproductSchema>

export const DonateSchema = z
  .object({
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
  .meta({ ref: 'Donate' })

export type Donate = z.infer<typeof DonateSchema>

export const FindlocationSchema = z
  .object({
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
  .meta({ ref: 'Findlocation' })

export type Findlocation = z.infer<typeof FindlocationSchema>

export const InitiatecheckoutSchema = z
  .object({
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
  .meta({ ref: 'Initiatecheckout' })

export type Initiatecheckout = z.infer<typeof InitiatecheckoutSchema>

export const PurchaseSchema = z
  .object({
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
  .meta({ ref: 'Purchase' })

export type Purchase = z.infer<typeof PurchaseSchema>

export const SearchSchema = z
  .object({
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
  .meta({ ref: 'Search' })

export type Search = z.infer<typeof SearchSchema>

export const StarttrialSchema = z
  .object({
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
  .meta({ ref: 'Starttrial' })

export type Starttrial = z.infer<typeof StarttrialSchema>

export const SubscribeSchema = z
  .object({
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
  .meta({ ref: 'Subscribe' })

export type Subscribe = z.infer<typeof SubscribeSchema>

export const V3Schema = z
  .object({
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
                      totalRowsToExtract: z
                        .enum(['All', 'First', 'Last', 'Random'])
                        .exactOptional(),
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
  .meta({ ref: 'V3' })

export type V3 = z.infer<typeof V3Schema>

export const V4Schema = z
  .object({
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
                      totalRowsToExtract: z
                        .enum(['All', 'First', 'Last', 'Random'])
                        .exactOptional(),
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
  .meta({ ref: 'V4' })

export type V4 = z.infer<typeof V4Schema>

export const V5Schema = z
  .object({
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
                      totalRowsToExtract: z
                        .enum(['All', 'First', 'Last', 'Random'])
                        .exactOptional(),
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
  .meta({ ref: 'V5' })

export type V5 = z.infer<typeof V5Schema>

export const PublicTypebotV5Schema = z
  .object({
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
                      totalRowsToExtract: z
                        .enum(['All', 'First', 'Last', 'Random'])
                        .exactOptional(),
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
  .meta({ ref: 'PublicTypebotV5' })

export type PublicTypebotV5 = z.infer<typeof PublicTypebotV5Schema>

export const PublicTypebotV6Schema = z
  .object({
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
  .meta({ ref: 'PublicTypebotV6' })

export type PublicTypebotV6 = z.infer<typeof PublicTypebotV6Schema>

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }
