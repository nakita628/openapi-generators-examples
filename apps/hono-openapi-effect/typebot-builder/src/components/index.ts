import { Schema } from 'effect'

export const StartSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('start'),
  label: Schema.String,
}).annotate({ identifier: 'Start' })

export type Start = Schema.Schema.Type<typeof StartSchema>

export const TextSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('text'),
  content: Schema.optionalKey(
    Schema.Struct({
      html: Schema.optionalKey(Schema.String),
      richText: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      plainText: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Text' })

export type Text = Schema.Schema.Type<typeof TextSchema>

export const ImageSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('image'),
  content: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      clickLink: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const VideoSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('video'),
  content: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'])),
      height: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      aspectRatio: Schema.optionalKey(Schema.String),
      maxWidth: Schema.optionalKey(Schema.String),
      queryParamsStr: Schema.optionalKey(Schema.String),
      areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
      isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const EmbedSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('embed'),
  content: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      height: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      waitForEvent: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          saveDataInVariableId: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Embed' })

export type Embed = Schema.Schema.Type<typeof EmbedSchema>

export const AudioSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('audio'),
  content: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'Audio' })

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const TextInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('text input'),
  options: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        Schema.Struct({
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      variableId: Schema.optionalKey(Schema.String),
      isLong: Schema.optionalKey(Schema.Boolean),
      inputMode: Schema.optionalKey(
        Schema.Literals(['text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']),
      ),
      audioClip: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          saveVariableId: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          saveVariableId: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'TextInput' })

export type TextInput = Schema.Schema.Type<typeof TextInputSchema>

export const EmailInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('email input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.Struct({
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      retryMessageContent: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'EmailInput' })

export type EmailInput = Schema.Schema.Type<typeof EmailInputSchema>

export const NumberInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('number input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.Struct({
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      min: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      max: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      step: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      locale: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/))),
      style: Schema.optionalKey(Schema.Literals(['decimal', 'currency', 'percent', 'unit'])),
      currency: Schema.optionalKey(Schema.String),
      unit: Schema.optionalKey(
        Schema.Literals([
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
      ),
    }),
  ),
}).annotate({ identifier: 'NumberInput' })

export type NumberInput = Schema.Schema.Type<typeof NumberInputSchema>

export const UrlInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('url input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.Struct({
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      retryMessageContent: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'UrlInput' })

export type UrlInput = Schema.Schema.Type<typeof UrlInputSchema>

export const PhoneNumberInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('phone number input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.Struct({
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      retryMessageContent: Schema.optionalKey(Schema.String),
      defaultCountryCode: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'PhoneNumberInput' })

export type PhoneNumberInput = Schema.Schema.Type<typeof PhoneNumberInputSchema>

export const DateInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('date input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.Struct({
          button: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          separator: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
            }),
          ),
        }),
      ),
      hasTime: Schema.optionalKey(Schema.Boolean),
      isRange: Schema.optionalKey(Schema.Boolean),
      format: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Format of the string is based on Unicode Technical Standard #35',
        }),
      ),
      min: Schema.optionalKey(Schema.String),
      max: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'DateInput' })

export type DateInput = Schema.Schema.Type<typeof DateInputSchema>

export const TimeInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('time input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(Schema.Struct({ button: Schema.optionalKey(Schema.String) })),
      format: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Format of the string is based on Unicode Technical Standard #35',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'TimeInput' })

export type TimeInput = Schema.Schema.Type<typeof TimeInputSchema>

export const PaymentInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('payment input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      provider: Schema.optionalKey(Schema.Literal('Stripe')),
      labels: Schema.optionalKey(
        Schema.Struct({
          button: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.String),
        }),
      ),
      additionalInformation: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.Struct({
              country: Schema.optionalKey(Schema.String),
              line1: Schema.optionalKey(Schema.String),
              line2: Schema.optionalKey(Schema.String),
              state: Schema.optionalKey(Schema.String),
              city: Schema.optionalKey(Schema.String),
              postalCode: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      credentialsId: Schema.optionalKey(Schema.String),
      currency: Schema.optionalKey(Schema.String),
      amount: Schema.optionalKey(Schema.String),
      retryMessageContent: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'PaymentInput' })

export type PaymentInput = Schema.Schema.Type<typeof PaymentInputSchema>

export const RatingInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('rating input'),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      buttonType: Schema.optionalKey(
        Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
      ),
      length: Schema.optionalKey(Schema.Number),
      startsAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      labels: Schema.optionalKey(
        Schema.Struct({
          left: Schema.optionalKey(Schema.String),
          right: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
        }),
      ),
      customIcon: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          svg: Schema.optionalKey(Schema.String),
        }),
      ),
      isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'RatingInput' })

export type RatingInput = Schema.Schema.Type<typeof RatingInputSchema>

export const CardsSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('cards'),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(
        Schema.Struct({
          displayCondition: Schema.optionalKey(
            Schema.Struct({
              isEnabled: Schema.optionalKey(Schema.Boolean),
              condition: Schema.optionalKey(
                Schema.Struct({
                  logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                  comparisons: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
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
                  ),
                }),
              ),
            }),
          ),
          internalValue: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
      imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      paths: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            text: Schema.optionalKey(Schema.String),
            outgoingEdgeId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
  options: Schema.optionalKey(
    Schema.Struct({
      variableId: Schema.optionalKey(Schema.String),
      saveResponseMapping: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            field: Schema.optionalKey(
              Schema.Literals(['Image URL', 'Title', 'Description', 'Button', 'Internal Value']),
            ),
            variableId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: 'Cards' })

export type Cards = Schema.Schema.Type<typeof CardsSchema>

export const ChoiceInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('choice input'),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      content: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
      displayCondition: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          condition: Schema.optionalKey(
            Schema.Struct({
              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
              comparisons: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    variableId: Schema.optionalKey(Schema.String),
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
              ),
            }),
          ),
        }),
      ),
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
}).annotate({ identifier: 'ChoiceInput' })

export type ChoiceInput = Schema.Schema.Type<typeof ChoiceInputSchema>

export const FileInputSchema = Schema.Struct({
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
          placeholder: Schema.optionalKey(Schema.String),
          button: Schema.optionalKey(Schema.String),
          clear: Schema.optionalKey(Schema.String),
          skip: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(
            Schema.Struct({
              single: Schema.optionalKey(Schema.String),
              multiple: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      allowedFileTypes: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
      capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
      visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
    }),
  ),
}).annotate({ identifier: 'FileInput' })

export type FileInput = Schema.Schema.Type<typeof FileInputSchema>

export const PictureChoiceInputSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('picture choice input'),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      pictureSrc: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
      displayCondition: Schema.optionalKey(
        Schema.Struct({
          isEnabled: Schema.optionalKey(Schema.Boolean),
          condition: Schema.optionalKey(
            Schema.Struct({
              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
              comparisons: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    variableId: Schema.optionalKey(Schema.String),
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
              ),
            }),
          ),
        }),
      ),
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
          isEnabled: Schema.optionalKey(Schema.Boolean),
          titlesVariableId: Schema.optionalKey(Schema.String),
          descriptionsVariableId: Schema.optionalKey(Schema.String),
          pictureSrcsVariableId: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'PictureChoiceInput' })

export type PictureChoiceInput = Schema.Schema.Type<typeof PictureChoiceInputSchema>

export const CodeSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Code'),
  options: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      content: Schema.optionalKey(Schema.String),
      isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
      shouldExecuteInParentContext: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'Code' })

export type Code = Schema.Schema.Type<typeof CodeSchema>

export const RedirectSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Redirect'),
  options: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      isNewTab: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'Redirect' })

export type Redirect = Schema.Schema.Type<typeof RedirectSchema>

export const CustomSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  expressionToEvaluate: Schema.optionalKey(Schema.String),
  isCode: Schema.optionalKey(Schema.Boolean),
  expressionDescription: Schema.optionalKey(Schema.String),
  saveErrorInVariableId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Custom'),
}).annotate({ identifier: 'Custom' })

export type Custom = Schema.Schema.Type<typeof CustomSchema>

export const NowSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Now' })

export type Now = Schema.Schema.Type<typeof NowSchema>

export const TodaySchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'Today' })

export type Today = Schema.Schema.Type<typeof TodaySchema>

export const MapItemWithSameIndexSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literal('Map item with same index'),
  mapListItemParams: Schema.optionalKey(
    Schema.Struct({
      baseItemVariableId: Schema.optionalKey(Schema.String),
      baseListVariableId: Schema.optionalKey(Schema.String),
      targetListVariableId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'MapItemWithSameIndex' })

export type MapItemWithSameIndex = Schema.Schema.Type<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literal('Append value(s)'),
  item: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AppendValues' })

export type AppendValues = Schema.Schema.Type<typeof AppendValuesSchema>

export const PopSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['Pop', 'Shift']),
  saveItemInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Pop' })

export type Pop = Schema.Schema.Type<typeof PopSchema>

export const SetVariableSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Set variable'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        variableId: Schema.optionalKey(Schema.String),
        isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
        expressionToEvaluate: Schema.optionalKey(Schema.String),
        isCode: Schema.optionalKey(Schema.Boolean),
        expressionDescription: Schema.optionalKey(Schema.String),
        saveErrorInVariableId: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Unknown),
      }),
      CustomSchema,
      NowSchema,
      TodaySchema,
      MapItemWithSameIndexSchema,
      AppendValuesSchema,
      PopSchema,
    ]),
  ),
}).annotate({ identifier: 'SetVariable' })

export type SetVariable = Schema.Schema.Type<typeof SetVariableSchema>

export const TypebotLinkSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Typebot link'),
  options: Schema.optionalKey(
    Schema.Struct({
      typebotId: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(Schema.String),
      mergeResults: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'TypebotLink' })

export type TypebotLink = Schema.Schema.Type<typeof TypebotLinkSchema>

export const WaitSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Wait'),
  options: Schema.optionalKey(
    Schema.Struct({
      secondsToWaitFor: Schema.optionalKey(Schema.String),
      shouldPause: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'Wait' })

export type Wait = Schema.Schema.Type<typeof WaitSchema>

export const JumpSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Jump'),
  options: Schema.optionalKey(
    Schema.Struct({
      groupId: Schema.optionalKey(Schema.String),
      blockId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Jump' })

export type Jump = Schema.Schema.Type<typeof JumpSchema>

export const ReturnSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Return'),
}).annotate({ identifier: 'Return' })

export type Return = Schema.Schema.Type<typeof ReturnSchema>

export const ConditionSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Condition'),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      content: Schema.optionalKey(
        Schema.Struct({
          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
          comparisons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                variableId: Schema.optionalKey(Schema.String),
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
          ),
        }),
      ),
    }),
  ),
  options: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'Condition' })

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const AbTestSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('AB test'),
  items: Schema.Tuple([
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      path: Schema.Literal('a'),
    }),
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      path: Schema.Literal('b'),
    }),
  ]),
  options: Schema.optionalKey(
    Schema.Struct({
      aPercent: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
      ),
    }),
  ),
}).annotate({ identifier: 'AbTest' })

export type AbTest = Schema.Schema.Type<typeof AbTestSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('webhook'),
  options: Schema.optionalKey(
    Schema.Struct({
      responseVariableMapping: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            bodyPath: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ChatwootSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Chatwoot'),
  options: Schema.optionalKey(
    Schema.Struct({
      task: Schema.optionalKey(Schema.Literals(['Show widget', 'Close widget'])),
      baseUrl: Schema.optionalKey(Schema.String),
      websiteToken: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          avatarUrl: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Chatwoot' })

export type Chatwoot = Schema.Schema.Type<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Google Analytics'),
  options: Schema.optionalKey(
    Schema.Struct({
      trackingId: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
      sendTo: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'GoogleAnalytics' })

export type GoogleAnalytics = Schema.Schema.Type<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = Schema.Struct({
  task: Schema.Literal('Create chat completion'),
  model: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          id: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['system', 'user', 'assistant'])),
          content: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
        Schema.Struct({
          id: Schema.String,
          role: Schema.Literal('Messages sequence ✨'),
          content: Schema.optionalKey(
            Schema.Struct({
              assistantMessagesVariableId: Schema.optionalKey(Schema.String),
              userMessagesVariableId: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
        Schema.Struct({
          id: Schema.String,
          role: Schema.Literal('Dialogue'),
          dialogueVariableId: Schema.optionalKey(Schema.String),
          startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
        }),
      ]),
    ),
  ),
  advancedSettings: Schema.optionalKey(
    Schema.Struct({
      temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
    }),
  ),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        valueToExtract: Schema.Literals([
          'Message content',
          'Total tokens',
          'Prompt tokens',
          'Completion tokens',
        ]),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  credentialsId: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateChatCompletion' })

export type CreateChatCompletion = Schema.Schema.Type<typeof CreateChatCompletionSchema>

export const CreateImageSchema = Schema.Struct({
  task: Schema.Literal('Create image'),
  prompt: Schema.optionalKey(Schema.String),
  advancedOptions: Schema.Struct({
    size: Schema.optionalKey(Schema.Literals(['256x256', '512x512', '1024x1024'])),
  }),
  responseMapping: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      valueToExtract: Schema.Literal('Image URL'),
      variableId: Schema.optionalKey(Schema.String),
    }),
  ),
  credentialsId: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateImage' })

export type CreateImage = Schema.Schema.Type<typeof CreateImageSchema>

export const CreateSpeechSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
  task: Schema.Literal('Create speech'),
  model: Schema.optionalKey(Schema.String),
  input: Schema.optionalKey(Schema.String),
  voice: Schema.optionalKey(Schema.Literals(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])),
  saveUrlInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateSpeech' })

export type CreateSpeech = Schema.Schema.Type<typeof CreateSpeechSchema>

export const OpenaiSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('OpenAI'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        task: Schema.optionalKey(Schema.Unknown),
        credentialsId: Schema.optionalKey(Schema.String),
        baseUrl: Schema.optionalKey(Schema.String),
        apiVersion: Schema.optionalKey(Schema.String),
      }),
      CreateChatCompletionSchema,
      CreateImageSchema,
      CreateSpeechSchema,
    ]),
  ),
}).annotate({ identifier: 'Openai' })

export type Openai = Schema.Schema.Type<typeof OpenaiSchema>

export const EmailSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Email'),
  options: Schema.optionalKey(
    Schema.Struct({
      credentialsId: Schema.optionalKey(Schema.String),
      isCustomBody: Schema.optionalKey(Schema.Boolean),
      isBodyCode: Schema.optionalKey(Schema.Boolean),
      recipients: Schema.optionalKey(Schema.Array(Schema.String)),
      subject: Schema.optionalKey(Schema.String),
      body: Schema.optionalKey(Schema.String),
      replyTo: Schema.optionalKey(Schema.String),
      cc: Schema.optionalKey(Schema.Array(Schema.String)),
      bcc: Schema.optionalKey(Schema.Array(Schema.String)),
      attachmentsVariableId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const LeadSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Lead' })

export type Lead = Schema.Schema.Type<typeof LeadSchema>

export const PixelSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Pixel'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        pixelId: Schema.optionalKey(Schema.String),
        isInitSkip: Schema.optionalKey(Schema.Boolean),
        params: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.String,
              key: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Unknown),
            }),
          ),
        ),
        eventType: Schema.optionalKey(Schema.Unknown),
      }),
      LeadSchema,
      Schema.Struct({
        pixelId: Schema.optionalKey(Schema.String),
        isInitSkip: Schema.optionalKey(Schema.Boolean),
        params: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.String,
              key: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Unknown),
            }),
          ),
        ),
        eventType: Schema.Literal('Custom'),
        name: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
}).annotate({ identifier: 'Pixel' })

export type Pixel = Schema.Schema.Type<typeof PixelSchema>

export const GetDataFromSheetSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  sheetId: Schema.optionalKey(Schema.String),
  spreadsheetId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Get data from sheet'),
  filter: Schema.optionalKey(
    Schema.Struct({
      comparisons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            column: Schema.optionalKey(Schema.String),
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
      ),
      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
    }),
  ),
  cellsToExtract: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String),
        id: Schema.String,
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  totalRowsToExtract: Schema.optionalKey(Schema.Literals(['All', 'First', 'Last', 'Random'])),
}).annotate({ identifier: 'GetDataFromSheet' })

export type GetDataFromSheet = Schema.Schema.Type<typeof GetDataFromSheetSchema>

export const InsertARowSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  sheetId: Schema.optionalKey(Schema.String),
  spreadsheetId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Insert a row'),
  cellsToInsert: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
        id: Schema.String,
      }),
    ),
  ),
}).annotate({ identifier: 'InsertARow' })

export type InsertARow = Schema.Schema.Type<typeof InsertARowSchema>

export const UpdateARowSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  sheetId: Schema.optionalKey(Schema.String),
  spreadsheetId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Update a row'),
  cellsToUpsert: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
        id: Schema.String,
      }),
    ),
  ),
  filter: Schema.optionalKey(
    Schema.Struct({
      comparisons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            column: Schema.optionalKey(Schema.String),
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
      ),
      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
    }),
  ),
}).annotate({ identifier: 'UpdateARow' })

export type UpdateARow = Schema.Schema.Type<typeof UpdateARowSchema>

export const GoogleSheetsSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Google Sheets'),
  options: Schema.optionalKey(
    Schema.Union([
      GetDataFromSheetSchema,
      InsertARowSchema,
      UpdateARowSchema,
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        sheetId: Schema.optionalKey(Schema.String),
        spreadsheetId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
    ]),
  ),
}).annotate({ identifier: 'GoogleSheets' })

export type GoogleSheets = Schema.Schema.Type<typeof GoogleSheetsSchema>

export const MakeComSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Make.com'),
  options: Schema.optionalKey(
    Schema.Struct({
      variablesForTest: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      responseVariableMapping: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            bodyPath: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      isCustomBody: Schema.optionalKey(Schema.Boolean),
      isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
      webhook: Schema.optionalKey(
        Schema.Struct({
          queryParams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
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
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(120)),
      ),
      proxyCredentialsId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Make.com' })

export type MakeCom = Schema.Schema.Type<typeof MakeComSchema>

export const PabblySchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Pabbly'),
  options: Schema.optionalKey(
    Schema.Struct({
      variablesForTest: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      responseVariableMapping: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            bodyPath: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      isCustomBody: Schema.optionalKey(Schema.Boolean),
      isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
      webhook: Schema.optionalKey(
        Schema.Struct({
          queryParams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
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
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(120)),
      ),
      proxyCredentialsId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Pabbly' })

export type Pabbly = Schema.Schema.Type<typeof PabblySchema>

export const ZapierSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('Zapier'),
  options: Schema.optionalKey(
    Schema.Struct({
      variablesForTest: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      responseVariableMapping: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            variableId: Schema.optionalKey(Schema.String),
            bodyPath: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      isCustomBody: Schema.optionalKey(Schema.Boolean),
      isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
      webhook: Schema.optionalKey(
        Schema.Struct({
          queryParams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                key: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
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
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(120)),
      ),
      proxyCredentialsId: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'Zapier' })

export type Zapier = Schema.Schema.Type<typeof ZapierSchema>

export const AskAssistantSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Ask Assistant'),
  assistantId: Schema.optionalKey(Schema.String),
  threadVariableId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  functions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        code: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  additionalInstructions: Schema.optionalKey(Schema.String),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literals(['Message', 'Thread ID'])),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  threadId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AskAssistant' })

export type AskAssistant = Schema.Schema.Type<typeof AskAssistantSchema>

export const AskModelSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Ask Model'),
  model: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(Schema.String),
  responseIdVariableId: Schema.optionalKey(Schema.String),
  fileSearchVectorStoreIds: Schema.optionalKey(Schema.Array(Schema.String)),
  fileSearchMaxNumResults: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
  fileSearchScoreThreshold: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
  webSearchEnabled: Schema.optionalKey(Schema.Boolean),
  codeInterpreterEnabled: Schema.optionalKey(Schema.Boolean),
  functions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        parameters: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('string'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                required: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('number'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                required: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('boolean'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                required: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('enum'),
                values: Schema.optionalKey(Schema.Array(Schema.String)),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                required: Schema.optionalKey(Schema.Boolean),
              }),
            ]),
          ),
        ),
        code: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literals(['Message', 'Response ID'])),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'AskModel' })

export type AskModel = Schema.Schema.Type<typeof AskModelSchema>

export const GenerateVariablesSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Generate variables'),
  model: Schema.optionalKey(Schema.String),
  prompt: Schema.optionalKey(Schema.String),
  variablesToExtract: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
        Schema.Struct({
          type: Schema.Literal('string'),
          variableId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          isRequired: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          type: Schema.Literal('number'),
          variableId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          isRequired: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          type: Schema.Literal('boolean'),
          variableId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          isRequired: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          type: Schema.Literal('array'),
          variableId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          isRequired: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          type: Schema.Literal('enum'),
          values: Schema.optionalKey(Schema.Array(Schema.String)),
          variableId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          isRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'GenerateVariables' })

export type GenerateVariables = Schema.Schema.Type<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(Schema.String),
  apiVersion: Schema.optionalKey(Schema.String),
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Create transcription'),
  url: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  prompt: Schema.optionalKey(Schema.String),
  transcriptionVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateTranscription' })

export type CreateTranscription = Schema.Schema.Type<typeof CreateTranscriptionSchema>

export const BookEventSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(Schema.String),
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Book event'),
  link: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.Literals(['Month', 'Weekly', 'Columns'])),
  name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  additionalNotes: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  anyPrefilledInformations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        questionId: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  saveBookedDateInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BookEvent' })

export type BookEvent = Schema.Schema.Type<typeof BookEventSchema>

export const CalComSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('cal-com'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        baseUrl: Schema.optionalKey(Schema.String),
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      BookEventSchema,
    ]),
  ),
}).annotate({ identifier: 'CalCom' })

export type CalCom = Schema.Schema.Type<typeof CalComSchema>

export const SendMessageSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Send Message'),
  botId: Schema.optionalKey(Schema.String),
  threadId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literals(['Message', 'Thread ID'])),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SendMessage' })

export type SendMessage = Schema.Schema.Type<typeof SendMessageSchema>

export const ChatNodeSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('chat-node'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      SendMessageSchema,
    ]),
  ),
}).annotate({ identifier: 'ChatNode' })

export type ChatNode = Schema.Schema.Type<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Generate a QR Code'),
  data: Schema.optionalKey(Schema.String),
  saveUrlInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GenerateAQrCode' })

export type GenerateAQrCode = Schema.Schema.Type<typeof GenerateAQrCodeSchema>

export const QrCodeSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('qr-code'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      GenerateAQrCodeSchema,
    ]),
  ),
}).annotate({ identifier: 'QrCode' })

export type QrCode = Schema.Schema.Type<typeof QrCodeSchema>

export const CreateChatMessageSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Create Chat Message'),
  query: Schema.optionalKey(Schema.String),
  conversationVariableId: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  inputs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(
          Schema.Literals([
            'Answer',
            'Total Tokens',
            'Message content',
            'Total tokens',
            'Prompt tokens',
            'Completion tokens',
          ]),
        ),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'CreateChatMessage' })

export type CreateChatMessage = Schema.Schema.Type<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Query Knowledge Base'),
  datasetId: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literal('Retrieved chunks')),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'QueryKnowledgeBase' })

export type QueryKnowledgeBase = Schema.Schema.Type<typeof QueryKnowledgeBaseSchema>

export const DifyAiSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('dify-ai'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      CreateChatMessageSchema,
      QueryKnowledgeBaseSchema,
    ]),
  ),
}).annotate({ identifier: 'DifyAi' })

export type DifyAi = Schema.Schema.Type<typeof DifyAiSchema>

export const MistralSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('mistral'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Generate variables'),
        model: Schema.optionalKey(Schema.String),
        prompt: Schema.optionalKey(Schema.String),
        variablesToExtract: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('string'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('number'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('boolean'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('array'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('enum'),
                values: Schema.optionalKey(Schema.Array(Schema.String)),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'Mistral' })

export type Mistral = Schema.Schema.Type<typeof MistralSchema>

export const ConvertTextToSpeechSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Convert text to speech'),
  text: Schema.optionalKey(Schema.String),
  voiceId: Schema.optionalKey(Schema.String),
  modelId: Schema.optionalKey(Schema.String),
  saveUrlInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConvertTextToSpeech' })

export type ConvertTextToSpeech = Schema.Schema.Type<typeof ConvertTextToSpeechSchema>

export const ElevenlabsSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('elevenlabs'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      ConvertTextToSpeechSchema,
    ]),
  ),
}).annotate({ identifier: 'Elevenlabs' })

export type Elevenlabs = Schema.Schema.Type<typeof ElevenlabsSchema>

export const AnthropicSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('anthropic'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create Chat Message'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        systemMessage: Schema.optionalKey(Schema.String),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        maxTokens: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(Schema.Literal('Message content')),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Generate variables'),
        model: Schema.optionalKey(Schema.String),
        prompt: Schema.optionalKey(Schema.String),
        variablesToExtract: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('string'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('number'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('boolean'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('array'),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
              Schema.Struct({
                type: Schema.Literal('enum'),
                values: Schema.optionalKey(Schema.Array(Schema.String)),
                variableId: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                isRequired: Schema.optionalKey(Schema.Boolean),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'Anthropic' })

export type Anthropic = Schema.Schema.Type<typeof AnthropicSchema>

export const TogetherAiSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('together-ai'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'TogetherAi' })

export type TogetherAi = Schema.Schema.Type<typeof TogetherAiSchema>

export const OpenRouterSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('open-router'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'OpenRouter' })

export type OpenRouter = Schema.Schema.Type<typeof OpenRouterSchema>

export const SearchRecordsSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Search Records'),
  tableId: Schema.optionalKey(Schema.String),
  viewId: Schema.optionalKey(Schema.String),
  returnType: Schema.optionalKey(Schema.Literals(['All', 'First', 'Last', 'Random'])),
  filter: Schema.optionalKey(
    Schema.Struct({
      comparisons: Schema.Array(
        Schema.Struct({
          input: Schema.optionalKey(Schema.String),
          operator: Schema.optionalKey(
            Schema.Literals([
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
          ),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
      joiner: Schema.optionalKey(Schema.Literals(['AND', 'OR'])),
    }),
  ),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fieldName: Schema.optionalKey(Schema.String),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SearchRecords' })

export type SearchRecords = Schema.Schema.Type<typeof SearchRecordsSchema>

export const CreateRecordSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Create Record'),
  tableId: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'CreateRecord' })

export type CreateRecord = Schema.Schema.Type<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Update Existing Record'),
  tableId: Schema.optionalKey(Schema.String),
  viewId: Schema.optionalKey(Schema.String),
  filter: Schema.optionalKey(
    Schema.Struct({
      comparisons: Schema.Array(
        Schema.Struct({
          input: Schema.optionalKey(Schema.String),
          operator: Schema.optionalKey(
            Schema.Literals([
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
          ),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
      joiner: Schema.optionalKey(Schema.Literals(['AND', 'OR'])),
    }),
  ),
  updates: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fieldName: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'UpdateExistingRecord' })

export type UpdateExistingRecord = Schema.Schema.Type<typeof UpdateExistingRecordSchema>

export const NocodbSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('nocodb'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      SearchRecordsSchema,
      CreateRecordSchema,
      UpdateExistingRecordSchema,
    ]),
  ),
}).annotate({ identifier: 'Nocodb' })

export type Nocodb = Schema.Schema.Type<typeof NocodbSchema>

export const AliasSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Alias'),
  userId: Schema.optionalKey(Schema.String),
  previousId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Alias' })

export type Alias = Schema.Schema.Type<typeof AliasSchema>

export const IdentifyUserSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Identify User'),
  userId: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  traits: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'IdentifyUser' })

export type IdentifyUser = Schema.Schema.Type<typeof IdentifyUserSchema>

export const PageSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Page'),
  userId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'Page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const TrackSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Track'),
  eventName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'Track' })

export type Track = Schema.Schema.Type<typeof TrackSchema>

export const SegmentSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('segment'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      AliasSchema,
      IdentifyUserSchema,
      PageSchema,
      TrackSchema,
    ]),
  ),
}).annotate({ identifier: 'Segment' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const GroqSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('groq'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'Groq' })

export type Groq = Schema.Schema.Type<typeof GroqSchema>

export const OpenWebWidgetSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Open Web Widget'),
  userId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  webWidgetKey: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OpenWebWidget' })

export type OpenWebWidget = Schema.Schema.Type<typeof OpenWebWidgetSchema>

export const ZendeskSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('zendesk'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      OpenWebWidgetSchema,
    ]),
  ),
}).annotate({ identifier: 'Zendesk' })

export type Zendesk = Schema.Schema.Type<typeof ZendeskSchema>

export const CaptureSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Capture'),
  isAnonymous: Schema.optionalKey(Schema.Boolean),
  distinctId: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  personProperties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'Capture' })

export type Capture = Schema.Schema.Type<typeof CaptureSchema>

export const IdentifyGroupSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Identify Group'),
  distinctId: Schema.optionalKey(Schema.String),
  groupType: Schema.optionalKey(Schema.String),
  groupKey: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'IdentifyGroup' })

export type IdentifyGroup = Schema.Schema.Type<typeof IdentifyGroupSchema>

export const PosthogSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('posthog'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      CaptureSchema,
      IdentifyGroupSchema,
    ]),
  ),
}).annotate({ identifier: 'Posthog' })

export type Posthog = Schema.Schema.Type<typeof PosthogSchema>

export const PerplexitySchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('perplexity'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'Perplexity' })

export type Perplexity = Schema.Schema.Type<typeof PerplexitySchema>

export const DeepseekSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('deepseek'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Create chat completion'),
        model: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ role: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                role: Schema.Literal('system'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('user'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('assistant'),
                content: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                role: Schema.Literal('Dialogue'),
                dialogueVariableId: Schema.optionalKey(Schema.String),
                startsBy: Schema.optionalKey(Schema.Literals(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({
                type: Schema.Literal('function'),
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                parameters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                      Schema.Struct({
                        type: Schema.Literal('string'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('number'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('boolean'),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                      Schema.Struct({
                        type: Schema.Literal('enum'),
                        values: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                      }),
                    ]),
                  ),
                ),
                code: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
        ),
        temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        responseMapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item: Schema.optionalKey(
                Schema.Literals([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
              ),
              variableId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ]),
  ),
}).annotate({ identifier: 'Deepseek' })

export type Deepseek = Schema.Schema.Type<typeof DeepseekSchema>

export const EmployeeIdSchema = Schema.Struct({
  type: Schema.Literal('Employee ID'),
  employeeId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EmployeeId' })

export type EmployeeId = Schema.Schema.Type<typeof EmployeeIdSchema>

export const GetUsersSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Get Users'),
  filter: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
      Schema.Struct({ type: Schema.Literal('User ID'), userId: Schema.optionalKey(Schema.String) }),
      EmployeeIdSchema,
    ]),
  ),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(
          Schema.Literals([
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
        ),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'GetUsers' })

export type GetUsers = Schema.Schema.Type<typeof GetUsersSchema>

export const SendFeedEventSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Send Feed Event'),
  categoryId: Schema.optionalKey(Schema.String),
  ribbonColor: Schema.optionalKey(Schema.String),
  sections: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
        Schema.Struct({
          type: Schema.Literal('Header'),
          title: Schema.optionalKey(Schema.String),
          iconUrl: Schema.optionalKey(Schema.String),
        }),
        Schema.Struct({ type: Schema.Literal('Text'), value: Schema.optionalKey(Schema.String) }),
        Schema.Struct({
          type: Schema.Literal('Labelled Text'),
          label: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          iconUrl: Schema.optionalKey(Schema.String),
        }),
        Schema.Struct({
          type: Schema.Literal('Image'),
          imageUrl: Schema.optionalKey(Schema.String),
          fitImage: Schema.optionalKey(Schema.Boolean),
          width: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
          height: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
        }),
        Schema.Struct({
          type: Schema.Literal('Image gallery'),
          imageUrls: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
        Schema.Struct({ type: Schema.Literal('YouTube'), link: Schema.optionalKey(Schema.String) }),
        Schema.Struct({
          type: Schema.Literal('Link'),
          url: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          imageUrl: Schema.optionalKey(Schema.String),
          imagePlacement: Schema.optionalKey(Schema.Literals(['left', 'right', 'top'])),
        }),
        Schema.Struct({
          type: Schema.Literal('Buttons'),
          buttons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                clientAction: Schema.Union([
                  Schema.Struct({ type: Schema.optionalKey(Schema.Unknown) }),
                  Schema.Struct({
                    type: Schema.Literal('Open Link'),
                    url: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    type: Schema.Literal('Open Webview'),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ]),
                label: Schema.optionalKey(Schema.String),
                iconUrl: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
        Schema.Struct({
          type: Schema.Literal('Attachment'),
          url: Schema.optionalKey(Schema.String),
        }),
        Schema.Struct({
          type: Schema.Literal('Event'),
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          allDay: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          type: Schema.Literal('Horizontal Bar Chart'),
          total: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
                label: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ]),
    ),
  ),
  allowComments: Schema.optionalKey(Schema.Boolean),
  allowReactions: Schema.optionalKey(Schema.Boolean),
  userIds: Schema.optionalKey(Schema.Array(Schema.String)),
  groupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  pushNotification: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literal('Event ID')),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SendFeedEvent' })

export type SendFeedEvent = Schema.Schema.Type<typeof SendFeedEventSchema>

export const SendChatMessageSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Send Chat Message'),
  userIds: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  unfurlLinks: Schema.optionalKey(Schema.Boolean),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literals(['Sent count', 'Failed user IDs'])),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SendChatMessage' })

export type SendChatMessage = Schema.Schema.Type<typeof SendChatMessageSchema>

export const BlinkSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('blink'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      GetUsersSchema,
      SendFeedEventSchema,
      SendChatMessageSchema,
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.Literal('Redirect'),
        url: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
}).annotate({ identifier: 'Blink' })

export type Blink = Schema.Schema.Type<typeof BlinkSchema>

export const SendEmailSchema = Schema.Struct({
  credentialsId: Schema.optionalKey(Schema.String),
  action: Schema.Literal('Send email'),
  to: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  attachments: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  from: Schema.optionalKey(Schema.String),
  threadId: Schema.optionalKey(Schema.String),
  replyTo: Schema.optionalKey(Schema.String),
  responseMapping: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.Literal('Thread ID')),
        variableId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SendEmail' })

export type SendEmail = Schema.Schema.Type<typeof SendEmailSchema>

export const GmailSchema = Schema.Struct({
  id: Schema.String,
  outgoingEdgeId: Schema.optionalKey(Schema.String),
  type: Schema.Literal('gmail'),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        credentialsId: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.Unknown),
      }),
      SendEmailSchema,
    ]),
  ),
}).annotate({ identifier: 'Gmail' })

export type Gmail = Schema.Schema.Type<typeof GmailSchema>

export const GoogleSchema = Schema.Struct({
  type: Schema.Literal('Google'),
  family: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Google' })

export type Google = Schema.Schema.Type<typeof GoogleSchema>

export const V6Schema = Schema.Struct({
  version: Schema.Literals(['6', '6.1']),
  id: Schema.String,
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
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                        ]),
                      ),
                    ),
                    tools: Schema.optionalKey(
                      Schema.Array(Schema.Union([Schema.Unknown, Schema.Unknown])),
                    ),
                    temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
                    responseMapping: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          item: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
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
                      Schema.Literals(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
        ),
      }),
    ),
    customCss: Schema.optionalKey(Schema.String),
  }),
  selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: Schema.Union([Schema.String, Schema.Null]),
  folderId: Schema.Union([Schema.String, Schema.Null]),
  publicId: Schema.Union([Schema.String, Schema.Null]),
  customDomain: Schema.Union([Schema.String, Schema.Null]),
  workspaceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resultsTablePreferences: Schema.Union([
    Schema.Struct({
      columnsOrder: Schema.Array(Schema.String),
      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
      columnsWidth: Schema.Record(Schema.String, Schema.Number),
    }),
    Schema.Null,
  ]),
  isArchived: Schema.Boolean,
  isClosed: Schema.Boolean,
  whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
  riskLevel: Schema.Union([Schema.Number, Schema.Null]),
  spaceId: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'V6' })

export type V6 = Schema.Schema.Type<typeof V6Schema>

export const V61Schema = Schema.Struct({
  version: Schema.Literals(['6', '6.1']),
  id: Schema.String,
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
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                        ]),
                      ),
                    ),
                    tools: Schema.optionalKey(
                      Schema.Array(Schema.Union([Schema.Unknown, Schema.Unknown])),
                    ),
                    temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
                    responseMapping: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          item: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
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
                      Schema.Literals(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
        ),
      }),
    ),
    customCss: Schema.optionalKey(Schema.String),
  }),
  selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: Schema.Union([Schema.String, Schema.Null]),
  folderId: Schema.Union([Schema.String, Schema.Null]),
  publicId: Schema.Union([Schema.String, Schema.Null]),
  customDomain: Schema.Union([Schema.String, Schema.Null]),
  workspaceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resultsTablePreferences: Schema.Union([
    Schema.Struct({
      columnsOrder: Schema.Array(Schema.String),
      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
      columnsWidth: Schema.Record(Schema.String, Schema.Number),
    }),
    Schema.Null,
  ]),
  isArchived: Schema.Boolean,
  isClosed: Schema.Boolean,
  whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
  riskLevel: Schema.Union([Schema.Number, Schema.Null]),
  spaceId: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'V6.1' })

export type V61 = Schema.Schema.Type<typeof V61Schema>

export const YesterdaySchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Yesterday' })

export type Yesterday = Schema.Schema.Type<typeof YesterdaySchema>

export const TomorrowSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tomorrow' })

export type Tomorrow = Schema.Schema.Type<typeof TomorrowSchema>

export const MomentOfTheDaySchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'MomentOfTheDay' })

export type MomentOfTheDay = Schema.Schema.Type<typeof MomentOfTheDaySchema>

export const EmptySchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnvironmentNameSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'EnvironmentName' })

export type EnvironmentName = Schema.Schema.Type<typeof EnvironmentNameSchema>

export const UserIdSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'UserId' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const ResultIdSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'ResultId' })

export type ResultId = Schema.Schema.Type<typeof ResultIdSchema>

export const RandomIdSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'RandomId' })

export type RandomId = Schema.Schema.Type<typeof RandomIdSchema>

export const PhoneNumberSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'PhoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ContactNameSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'ContactName' })

export type ContactName = Schema.Schema.Type<typeof ContactNameSchema>

export const TranscriptSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'Transcript' })

export type Transcript = Schema.Schema.Type<typeof TranscriptSchema>

export const ReferralClickIdSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'ReferralClickId' })

export type ReferralClickId = Schema.Schema.Type<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'ReferralSourceId' })

export type ReferralSourceId = Schema.Schema.Type<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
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
}).annotate({ identifier: 'DeviceType' })

export type DeviceType = Schema.Schema.Type<typeof DeviceTypeSchema>

export const ShiftSchema = Schema.Struct({
  variableId: Schema.optionalKey(Schema.String),
  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['Pop', 'Shift']),
  saveItemInVariableId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Shift' })

export type Shift = Schema.Schema.Type<typeof ShiftSchema>

export const ContactSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CompleteregistrationSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Completeregistration' })

export type Completeregistration = Schema.Schema.Type<typeof CompleteregistrationSchema>

export const ScheduleSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Schedule' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const SubmitapplicationSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Submitapplication' })

export type Submitapplication = Schema.Schema.Type<typeof SubmitapplicationSchema>

export const ViewcontentSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Viewcontent' })

export type Viewcontent = Schema.Schema.Type<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Addpaymentinfo' })

export type Addpaymentinfo = Schema.Schema.Type<typeof AddpaymentinfoSchema>

export const AddtocartSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Addtocart' })

export type Addtocart = Schema.Schema.Type<typeof AddtocartSchema>

export const AddtowishlistSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Addtowishlist' })

export type Addtowishlist = Schema.Schema.Type<typeof AddtowishlistSchema>

export const CustomizeproductSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Customizeproduct' })

export type Customizeproduct = Schema.Schema.Type<typeof CustomizeproductSchema>

export const DonateSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Donate' })

export type Donate = Schema.Schema.Type<typeof DonateSchema>

export const FindlocationSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Findlocation' })

export type Findlocation = Schema.Schema.Type<typeof FindlocationSchema>

export const InitiatecheckoutSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Initiatecheckout' })

export type Initiatecheckout = Schema.Schema.Type<typeof InitiatecheckoutSchema>

export const PurchaseSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Purchase' })

export type Purchase = Schema.Schema.Type<typeof PurchaseSchema>

export const SearchSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Search' })

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const StarttrialSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Starttrial' })

export type Starttrial = Schema.Schema.Type<typeof StarttrialSchema>

export const SubscribeSchema = Schema.Struct({
  pixelId: Schema.optionalKey(Schema.String),
  isInitSkip: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        key: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Unknown),
      }),
    ),
  ),
  eventType: Schema.Literals([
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
}).annotate({ identifier: 'Subscribe' })

export type Subscribe = Schema.Schema.Type<typeof SubscribeSchema>

export const V3Schema = Schema.Struct({
  version: Schema.Literals(['3', '4', '5']),
  id: Schema.String,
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
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      placeholder: Schema.optionalKey(Schema.String),
                      button: Schema.optionalKey(Schema.String),
                      clear: Schema.optionalKey(Schema.String),
                      skip: Schema.optionalKey(Schema.String),
                      success: Schema.optionalKey(
                        Schema.Struct({
                          single: Schema.optionalKey(Schema.String),
                          multiple: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      types: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                  capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                  sizeLimit: Schema.optionalKey(Schema.Number),
                  visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
                }),
              ),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('picture choice input'),
              items: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  pictureSrc: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      titlesVariableId: Schema.optionalKey(Schema.String),
                      descriptionsVariableId: Schema.optionalKey(Schema.String),
                      pictureSrcsVariableId: Schema.optionalKey(Schema.String),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(
                    Schema.Struct({
                      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    }),
                  ),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('a'),
                }),
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('b'),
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
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Get data from sheet'),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                    cellsToExtract: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    totalRowsToExtract: Schema.optionalKey(
                      Schema.Literals(['All', 'First', 'Last', 'Random']),
                    ),
                  }),
                  InsertARowSchema,
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Update a row'),
                    cellsToUpsert: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          value: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                  }),
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Pabbly'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Zapier'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
        ),
      }),
    ),
    customCss: Schema.optionalKey(Schema.String),
  }),
  selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: Schema.Union([Schema.String, Schema.Null]),
  folderId: Schema.Union([Schema.String, Schema.Null]),
  publicId: Schema.Union([Schema.String, Schema.Null]),
  customDomain: Schema.Union([Schema.String, Schema.Null]),
  workspaceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resultsTablePreferences: Schema.Union([
    Schema.Struct({
      columnsOrder: Schema.Array(Schema.String),
      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
      columnsWidth: Schema.Record(Schema.String, Schema.Number),
    }),
    Schema.Null,
  ]),
  isArchived: Schema.Boolean,
  isClosed: Schema.Boolean,
  whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
  riskLevel: Schema.Union([Schema.Number, Schema.Null]),
  spaceId: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'V3' })

export type V3 = Schema.Schema.Type<typeof V3Schema>

export const V4Schema = Schema.Struct({
  version: Schema.Literals(['3', '4', '5']),
  id: Schema.String,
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
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      placeholder: Schema.optionalKey(Schema.String),
                      button: Schema.optionalKey(Schema.String),
                      clear: Schema.optionalKey(Schema.String),
                      skip: Schema.optionalKey(Schema.String),
                      success: Schema.optionalKey(
                        Schema.Struct({
                          single: Schema.optionalKey(Schema.String),
                          multiple: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      types: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                  capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                  sizeLimit: Schema.optionalKey(Schema.Number),
                  visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
                }),
              ),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('picture choice input'),
              items: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  pictureSrc: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      titlesVariableId: Schema.optionalKey(Schema.String),
                      descriptionsVariableId: Schema.optionalKey(Schema.String),
                      pictureSrcsVariableId: Schema.optionalKey(Schema.String),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(
                    Schema.Struct({
                      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    }),
                  ),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('a'),
                }),
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('b'),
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
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Get data from sheet'),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                    cellsToExtract: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    totalRowsToExtract: Schema.optionalKey(
                      Schema.Literals(['All', 'First', 'Last', 'Random']),
                    ),
                  }),
                  InsertARowSchema,
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Update a row'),
                    cellsToUpsert: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          value: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                  }),
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Pabbly'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Zapier'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
        ),
      }),
    ),
    customCss: Schema.optionalKey(Schema.String),
  }),
  selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: Schema.Union([Schema.String, Schema.Null]),
  folderId: Schema.Union([Schema.String, Schema.Null]),
  publicId: Schema.Union([Schema.String, Schema.Null]),
  customDomain: Schema.Union([Schema.String, Schema.Null]),
  workspaceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resultsTablePreferences: Schema.Union([
    Schema.Struct({
      columnsOrder: Schema.Array(Schema.String),
      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
      columnsWidth: Schema.Record(Schema.String, Schema.Number),
    }),
    Schema.Null,
  ]),
  isArchived: Schema.Boolean,
  isClosed: Schema.Boolean,
  whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
  riskLevel: Schema.Union([Schema.Number, Schema.Null]),
  spaceId: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'V4' })

export type V4 = Schema.Schema.Type<typeof V4Schema>

export const V5Schema = Schema.Struct({
  version: Schema.Literals(['3', '4', '5']),
  id: Schema.String,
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
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      placeholder: Schema.optionalKey(Schema.String),
                      button: Schema.optionalKey(Schema.String),
                      clear: Schema.optionalKey(Schema.String),
                      skip: Schema.optionalKey(Schema.String),
                      success: Schema.optionalKey(
                        Schema.Struct({
                          single: Schema.optionalKey(Schema.String),
                          multiple: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      types: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                  capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                  sizeLimit: Schema.optionalKey(Schema.Number),
                  visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
                }),
              ),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('picture choice input'),
              items: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  pictureSrc: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      titlesVariableId: Schema.optionalKey(Schema.String),
                      descriptionsVariableId: Schema.optionalKey(Schema.String),
                      pictureSrcsVariableId: Schema.optionalKey(Schema.String),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(
                    Schema.Struct({
                      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    }),
                  ),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('a'),
                }),
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('b'),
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
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Get data from sheet'),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                    cellsToExtract: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    totalRowsToExtract: Schema.optionalKey(
                      Schema.Literals(['All', 'First', 'Last', 'Random']),
                    ),
                  }),
                  InsertARowSchema,
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Update a row'),
                    cellsToUpsert: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          value: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                  }),
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Pabbly'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Zapier'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
        ),
      }),
    ),
    customCss: Schema.optionalKey(Schema.String),
  }),
  selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  icon: Schema.Union([Schema.String, Schema.Null]),
  folderId: Schema.Union([Schema.String, Schema.Null]),
  publicId: Schema.Union([Schema.String, Schema.Null]),
  customDomain: Schema.Union([Schema.String, Schema.Null]),
  workspaceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resultsTablePreferences: Schema.Union([
    Schema.Struct({
      columnsOrder: Schema.Array(Schema.String),
      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
      columnsWidth: Schema.Record(Schema.String, Schema.Number),
    }),
    Schema.Null,
  ]),
  isArchived: Schema.Boolean,
  isClosed: Schema.Boolean,
  whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
  riskLevel: Schema.Union([Schema.Number, Schema.Null]),
  spaceId: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'V5' })

export type V5 = Schema.Schema.Type<typeof V5Schema>

export const PublicTypebotV5Schema = Schema.Struct({
  id: Schema.String,
  version: Schema.Literals(['3', '4', '5']),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastActivityAt: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  typebotId: Schema.String,
  groups: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      title: Schema.String,
      graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
      blocks: Schema.Array(
        Schema.Union([
          StartSchema,
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      placeholder: Schema.optionalKey(Schema.String),
                      button: Schema.optionalKey(Schema.String),
                      clear: Schema.optionalKey(Schema.String),
                      skip: Schema.optionalKey(Schema.String),
                      success: Schema.optionalKey(
                        Schema.Struct({
                          single: Schema.optionalKey(Schema.String),
                          multiple: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      types: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                  capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                  sizeLimit: Schema.optionalKey(Schema.Number),
                  visibility: Schema.optionalKey(Schema.Literals(['Auto', 'Public', 'Private'])),
                }),
              ),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('picture choice input'),
              items: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  pictureSrc: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  displayCondition: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      condition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Unknown),
                          comparisons: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  ),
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
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      titlesVariableId: Schema.optionalKey(Schema.String),
                      descriptionsVariableId: Schema.optionalKey(Schema.String),
                      pictureSrcsVariableId: Schema.optionalKey(Schema.String),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  content: Schema.optionalKey(
                    Schema.Struct({
                      logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    }),
                  ),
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
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('a'),
                }),
                Schema.Struct({
                  id: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  path: Schema.Literal('b'),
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
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Get data from sheet'),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                    cellsToExtract: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    totalRowsToExtract: Schema.optionalKey(
                      Schema.Literals(['All', 'First', 'Last', 'Random']),
                    ),
                  }),
                  InsertARowSchema,
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
                    action: Schema.Literal('Update a row'),
                    cellsToUpsert: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column: Schema.optionalKey(Schema.Unknown),
                          value: Schema.optionalKey(Schema.Unknown),
                          id: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    referenceCell: Schema.optionalKey(
                      Schema.Struct({
                        column: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        id: Schema.String,
                      }),
                    ),
                    filter: Schema.optionalKey(
                      Schema.Struct({
                        comparisons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                      }),
                    ),
                  }),
                  Schema.Struct({
                    credentialsId: Schema.optionalKey(Schema.String),
                    sheetId: Schema.optionalKey(Schema.String),
                    spreadsheetId: Schema.optionalKey(Schema.String),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Pabbly'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              id: Schema.String,
              outgoingEdgeId: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Zapier'),
              options: Schema.optionalKey(
                Schema.Struct({
                  variablesForTest: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String,
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
              webhookId: Schema.optionalKey(Schema.String),
            }),
          ]),
        ]),
      ),
    }),
  ),
  events: Schema.Null,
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
}).annotate({ identifier: 'PublicTypebotV5' })

export type PublicTypebotV5 = Schema.Schema.Type<typeof PublicTypebotV5Schema>

export const PublicTypebotV6Schema = Schema.Struct({
  id: Schema.String,
  version: Schema.Literals(['6', '6.1']),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastActivityAt: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  typebotId: Schema.String,
  groups: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      title: Schema.String,
      graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
      blocks: Schema.Array(
        Schema.Union([
          StartSchema,
          Schema.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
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
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  responseVariableMapping: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        variableId: Schema.optionalKey(Schema.String),
                        bodyPath: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  isCustomBody: Schema.optionalKey(Schema.Boolean),
                  isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                  webhook: Schema.optionalKey(
                    Schema.Struct({
                      queryParams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Unknown),
                            key: Schema.optionalKey(Schema.Unknown),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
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
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                          Schema.Unknown,
                        ]),
                      ),
                    ),
                    tools: Schema.optionalKey(
                      Schema.Array(Schema.Union([Schema.Unknown, Schema.Unknown])),
                    ),
                    temperature: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
                    responseMapping: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          item: Schema.optionalKey(Schema.Unknown),
                          variableId: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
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
                      Schema.Literals(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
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
  events: Schema.Tuple([
    Schema.Struct({
      id: Schema.String,
      outgoingEdgeId: Schema.optionalKey(Schema.String),
      graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
      type: Schema.Literal('start'),
    }),
  ]),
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
      to: Schema.Struct({ groupId: Schema.String, blockId: Schema.optionalKey(Schema.String) }),
    }),
  ),
  variables: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      isSessionVariable: Schema.optionalKey(Schema.Boolean),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.Union([Schema.String, Schema.Array(Schema.Union([Schema.String, Schema.Null]))]),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ),
            shadow: Schema.optionalKey(Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl'])),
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
          Schema.Struct({ layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])) }),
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
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5)),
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
          ).annotate({ description: 'Expiration delay in hours after latest interaction' }),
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
      Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
    ),
  }),
}).annotate({ identifier: 'PublicTypebotV6' })

export type PublicTypebotV6 = Schema.Schema.Type<typeof PublicTypebotV6Schema>

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }
