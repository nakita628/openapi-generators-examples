import { t } from 'elysia'

export const StartSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('start'),
  label: t.String(),
})

export const TextSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('text'),
  content: t.Optional(
    t.Object({
      html: t.Optional(t.String()),
      richText: t.Optional(t.Array(t.Unknown())),
      plainText: t.Optional(t.String()),
    }),
  ),
})

export const ImageSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('image'),
  content: t.Optional(
    t.Object({
      url: t.Optional(t.String()),
      clickLink: t.Optional(t.Object({ url: t.Optional(t.String()), alt: t.Optional(t.String()) })),
    }),
  ),
})

export const VideoSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('video'),
  content: t.Optional(
    t.Object({
      url: t.Optional(t.String()),
      id: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet'], { default: undefined }),
      ),
      height: t.Optional(t.Union([t.String(), t.Number()])),
      aspectRatio: t.Optional(t.String()),
      maxWidth: t.Optional(t.String()),
      queryParamsStr: t.Optional(t.String()),
      areControlsDisplayed: t.Optional(t.Boolean()),
      isAutoplayEnabled: t.Optional(t.Boolean()),
    }),
  ),
})

export const EmbedSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('embed'),
  content: t.Optional(
    t.Object({
      url: t.Optional(t.String()),
      height: t.Optional(t.Union([t.String(), t.Number()])),
      waitForEvent: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          saveDataInVariableId: t.Optional(t.String()),
        }),
      ),
    }),
  ),
})

export const AudioSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('audio'),
  content: t.Optional(
    t.Object({ url: t.Optional(t.String()), isAutoplayEnabled: t.Optional(t.Boolean()) }),
  ),
})

export const TextInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('text input'),
  options: t.Optional(
    t.Object({
      labels: t.Optional(
        t.Object({ placeholder: t.Optional(t.String()), button: t.Optional(t.String()) }),
      ),
      variableId: t.Optional(t.String()),
      isLong: t.Optional(t.Boolean()),
      inputMode: t.Optional(
        t.UnionEnum(['text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'], {
          default: undefined,
        }),
      ),
      audioClip: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          saveVariableId: t.Optional(t.String()),
          visibility: t.Optional(
            t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
          ),
        }),
      ),
      attachments: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          saveVariableId: t.Optional(t.String()),
          visibility: t.Optional(
            t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
          ),
        }),
      ),
    }),
  ),
})

export const EmailInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('email input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(
        t.Object({ placeholder: t.Optional(t.String()), button: t.Optional(t.String()) }),
      ),
      retryMessageContent: t.Optional(t.String()),
    }),
  ),
})

export const NumberInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('number input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(
        t.Object({ placeholder: t.Optional(t.String()), button: t.Optional(t.String()) }),
      ),
      min: t.Optional(t.Union([t.String(), t.Number()])),
      max: t.Optional(t.Union([t.String(), t.Number()])),
      step: t.Optional(t.Union([t.String(), t.Number()])),
      locale: t.Optional(t.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
      style: t.Optional(
        t.UnionEnum(['decimal', 'currency', 'percent', 'unit'], { default: undefined }),
      ),
      currency: t.Optional(t.String()),
      unit: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    }),
  ),
})

export const UrlInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('url input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(
        t.Object({ placeholder: t.Optional(t.String()), button: t.Optional(t.String()) }),
      ),
      retryMessageContent: t.Optional(t.String()),
    }),
  ),
})

export const PhoneNumberInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('phone number input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(
        t.Object({ placeholder: t.Optional(t.String()), button: t.Optional(t.String()) }),
      ),
      retryMessageContent: t.Optional(t.String()),
      defaultCountryCode: t.Optional(t.String()),
    }),
  ),
})

export const DateInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('date input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(
        t.Object({
          button: t.Optional(t.String()),
          from: t.Optional(t.String()),
          to: t.Optional(t.String()),
          separator: t.Optional(
            t.String({
              description:
                "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
            }),
          ),
        }),
      ),
      hasTime: t.Optional(t.Boolean()),
      isRange: t.Optional(t.Boolean()),
      format: t.Optional(
        t.String({
          description: 'Format of the string is based on Unicode Technical Standard #35',
        }),
      ),
      min: t.Optional(t.String()),
      max: t.Optional(t.String()),
    }),
  ),
})

export const TimeInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('time input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      labels: t.Optional(t.Object({ button: t.Optional(t.String()) })),
      format: t.Optional(
        t.String({
          description: 'Format of the string is based on Unicode Technical Standard #35',
        }),
      ),
    }),
  ),
})

export const PaymentInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('payment input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      provider: t.Optional(t.Literal('Stripe')),
      labels: t.Optional(
        t.Object({ button: t.Optional(t.String()), success: t.Optional(t.String()) }),
      ),
      additionalInformation: t.Optional(
        t.Object({
          description: t.Optional(t.String()),
          name: t.Optional(t.String()),
          email: t.Optional(t.String()),
          phoneNumber: t.Optional(t.String()),
          address: t.Optional(
            t.Object({
              country: t.Optional(t.String()),
              line1: t.Optional(t.String()),
              line2: t.Optional(t.String()),
              state: t.Optional(t.String()),
              city: t.Optional(t.String()),
              postalCode: t.Optional(t.String()),
            }),
          ),
        }),
      ),
      credentialsId: t.Optional(t.String()),
      currency: t.Optional(t.String()),
      amount: t.Optional(t.String()),
      retryMessageContent: t.Optional(t.String()),
    }),
  ),
})

export const RatingInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('rating input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      buttonType: t.Optional(t.Union([t.Literal('Icons'), t.Literal('Numbers')])),
      length: t.Optional(t.Number()),
      startsAt: t.Optional(t.Union([t.String(), t.Number()])),
      labels: t.Optional(
        t.Object({
          left: t.Optional(t.String()),
          right: t.Optional(t.String()),
          button: t.Optional(t.String()),
        }),
      ),
      customIcon: t.Optional(
        t.Object({ isEnabled: t.Optional(t.Boolean()), svg: t.Optional(t.String()) }),
      ),
      isOneClickSubmitEnabled: t.Optional(t.Boolean()),
    }),
  ),
})

export const CardsSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('cards'),
  items: t.Array(
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      options: t.Optional(
        t.Object({
          displayCondition: t.Optional(
            t.Object({
              isEnabled: t.Optional(t.Boolean()),
              condition: t.Optional(
                t.Object({
                  logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
                  comparisons: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        comparisonOperator: t.Optional(
                          t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                        ),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                }),
              ),
            }),
          ),
          internalValue: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
      imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      paths: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            text: t.Optional(t.String()),
            outgoingEdgeId: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      saveResponseMapping: t.Optional(
        t.Array(
          t.Object({
            field: t.Optional(
              t.UnionEnum(['Image URL', 'Title', 'Description', 'Button', 'Internal Value'], {
                default: undefined,
              }),
            ),
            variableId: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const ChoiceInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('choice input'),
  items: t.Array(
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      content: t.Optional(t.String()),
      value: t.Optional(t.String()),
      displayCondition: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          condition: t.Optional(
            t.Object({
              logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
              comparisons: t.Optional(
                t.Array(
                  t.Object({
                    id: t.String(),
                    variableId: t.Optional(t.String()),
                    comparisonOperator: t.Optional(
                      t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                    ),
                    value: t.Optional(t.String()),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      isMultipleChoice: t.Optional(t.Boolean()),
      buttonLabel: t.Optional(t.String()),
      dynamicVariableId: t.Optional(t.String()),
      isSearchable: t.Optional(t.Boolean()),
      searchInputPlaceholder: t.Optional(t.String()),
      areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
    }),
  ),
})

export const FileInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('file input'),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      isRequired: t.Optional(t.Boolean()),
      isMultipleAllowed: t.Optional(t.Boolean()),
      labels: t.Optional(
        t.Object({
          placeholder: t.Optional(t.String()),
          button: t.Optional(t.String()),
          clear: t.Optional(t.String()),
          skip: t.Optional(t.String()),
          success: t.Optional(
            t.Object({ single: t.Optional(t.String()), multiple: t.Optional(t.String()) }),
          ),
        }),
      ),
      allowedFileTypes: t.Optional(
        t.Object({ isEnabled: t.Optional(t.Boolean()), types: t.Optional(t.Array(t.String())) }),
      ),
      capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
      visibility: t.Optional(t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined })),
    }),
  ),
})

export const PictureChoiceInputSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('picture choice input'),
  items: t.Array(
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      pictureSrc: t.Optional(t.String()),
      title: t.Optional(t.String()),
      description: t.Optional(t.String()),
      value: t.Optional(t.String()),
      displayCondition: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          condition: t.Optional(
            t.Object({
              logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
              comparisons: t.Optional(
                t.Array(
                  t.Object({
                    id: t.String(),
                    variableId: t.Optional(t.String()),
                    comparisonOperator: t.Optional(
                      t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                    ),
                    value: t.Optional(t.String()),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  options: t.Optional(
    t.Object({
      variableId: t.Optional(t.String()),
      isMultipleChoice: t.Optional(t.Boolean()),
      isSearchable: t.Optional(t.Boolean()),
      buttonLabel: t.Optional(t.String()),
      searchInputPlaceholder: t.Optional(t.String()),
      dynamicItems: t.Optional(
        t.Object({
          isEnabled: t.Optional(t.Boolean()),
          titlesVariableId: t.Optional(t.String()),
          descriptionsVariableId: t.Optional(t.String()),
          pictureSrcsVariableId: t.Optional(t.String()),
        }),
      ),
    }),
  ),
})

export const CodeSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Code'),
  options: t.Optional(
    t.Object({
      name: t.Optional(t.String()),
      content: t.Optional(t.String()),
      isExecutedOnClient: t.Optional(t.Boolean()),
      shouldExecuteInParentContext: t.Optional(t.Boolean()),
    }),
  ),
})

export const RedirectSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Redirect'),
  options: t.Optional(t.Object({ url: t.Optional(t.String()), isNewTab: t.Optional(t.Boolean()) })),
})

export const CustomSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  expressionToEvaluate: t.Optional(t.String()),
  isCode: t.Optional(t.Boolean()),
  expressionDescription: t.Optional(t.String()),
  saveErrorInVariableId: t.Optional(t.String()),
  type: t.Literal('Custom'),
})

export const NowSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(['Now', 'Yesterday', 'Tomorrow'], { default: undefined }),
  timeZone: t.Optional(t.String()),
})

export const TodaySchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const MapItemWithSameIndexSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.Literal('Map item with same index'),
  mapListItemParams: t.Optional(
    t.Object({
      baseItemVariableId: t.Optional(t.String()),
      baseListVariableId: t.Optional(t.String()),
      targetListVariableId: t.Optional(t.String()),
    }),
  ),
})

export const AppendValuesSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.Literal('Append value(s)'),
  item: t.Optional(t.String()),
})

export const PopSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(['Pop', 'Shift'], { default: undefined }),
  saveItemInVariableId: t.Optional(t.String()),
})

export const SetVariableSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Set variable'),
  options: t.Optional(
    t.Union([
      t.Object({
        variableId: t.Optional(t.String()),
        isExecutedOnClient: t.Optional(t.Boolean()),
        expressionToEvaluate: t.Optional(t.String()),
        isCode: t.Optional(t.Boolean()),
        expressionDescription: t.Optional(t.String()),
        saveErrorInVariableId: t.Optional(t.String()),
        type: t.Optional(t.Not(t.Unknown())),
      }),
      CustomSchema,
      NowSchema,
      TodaySchema,
      MapItemWithSameIndexSchema,
      AppendValuesSchema,
      PopSchema,
    ]),
  ),
})

export const TypebotLinkSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Typebot link'),
  options: t.Optional(
    t.Object({
      typebotId: t.Optional(t.String()),
      groupId: t.Optional(t.String()),
      mergeResults: t.Optional(t.Boolean()),
    }),
  ),
})

export const WaitSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Wait'),
  options: t.Optional(
    t.Object({ secondsToWaitFor: t.Optional(t.String()), shouldPause: t.Optional(t.Boolean()) }),
  ),
})

export const JumpSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Jump'),
  options: t.Optional(
    t.Object({ groupId: t.Optional(t.String()), blockId: t.Optional(t.String()) }),
  ),
})

export const ReturnSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Return'),
})

export const ConditionSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Condition'),
  items: t.Array(
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      content: t.Optional(
        t.Object({
          logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
          comparisons: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                variableId: t.Optional(t.String()),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  options: t.Optional(t.Not(t.Unknown())),
})

export const AbTestSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('AB test'),
  items: t.Tuple([
    t.Object({ id: t.String(), outgoingEdgeId: t.Optional(t.String()), path: t.Literal('a') }),
    t.Object({ id: t.String(), outgoingEdgeId: t.Optional(t.String()), path: t.Literal('b') }),
  ]),
  options: t.Optional(t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) })),
})

export const WebhookSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('webhook'),
  options: t.Optional(
    t.Object({
      responseVariableMapping: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            bodyPath: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const ChatwootSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Chatwoot'),
  options: t.Optional(
    t.Object({
      task: t.Optional(t.UnionEnum(['Show widget', 'Close widget'], { default: undefined })),
      baseUrl: t.Optional(t.String()),
      websiteToken: t.Optional(t.String()),
      user: t.Optional(
        t.Object({
          id: t.Optional(t.String()),
          email: t.Optional(t.String()),
          name: t.Optional(t.String()),
          avatarUrl: t.Optional(t.String()),
          phoneNumber: t.Optional(t.String()),
        }),
      ),
    }),
  ),
})

export const GoogleAnalyticsSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Google Analytics'),
  options: t.Optional(
    t.Object({
      trackingId: t.Optional(t.String()),
      category: t.Optional(t.String()),
      action: t.Optional(t.String()),
      label: t.Optional(t.String()),
      value: t.Optional(t.Union([t.String(), t.Number()])),
      sendTo: t.Optional(t.String()),
    }),
  ),
})

export const CreateChatCompletionSchema = t.Object({
  task: t.Literal('Create chat completion'),
  model: t.Optional(t.String()),
  messages: t.Optional(
    t.Array(
      t.Union([
        t.Object({
          id: t.String(),
          role: t.Optional(t.UnionEnum(['system', 'user', 'assistant'], { default: undefined })),
          content: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
        t.Object({
          id: t.String(),
          role: t.Literal('Messages sequence ✨'),
          content: t.Optional(
            t.Object({
              assistantMessagesVariableId: t.Optional(t.String()),
              userMessagesVariableId: t.Optional(t.String()),
            }),
          ),
        }),
        t.Object({
          id: t.String(),
          role: t.Literal('Dialogue'),
          dialogueVariableId: t.Optional(t.String()),
          startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
        }),
      ]),
    ),
  ),
  advancedSettings: t.Optional(
    t.Object({ temperature: t.Optional(t.Union([t.String(), t.Number()])) }),
  ),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        id: t.String(),
        valueToExtract: t.UnionEnum(
          ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
          { default: undefined },
        ),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
  credentialsId: t.Optional(t.String()),
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
})

export const CreateImageSchema = t.Object({
  task: t.Literal('Create image'),
  prompt: t.Optional(t.String()),
  advancedOptions: t.Object({
    size: t.Optional(t.UnionEnum(['256x256', '512x512', '1024x1024'], { default: undefined })),
  }),
  responseMapping: t.Array(
    t.Object({
      id: t.String(),
      valueToExtract: t.Literal('Image URL'),
      variableId: t.Optional(t.String()),
    }),
  ),
  credentialsId: t.Optional(t.String()),
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
})

export const CreateSpeechSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
  task: t.Literal('Create speech'),
  model: t.Optional(t.String()),
  input: t.Optional(t.String()),
  voice: t.Optional(
    t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], { default: undefined }),
  ),
  saveUrlInVariableId: t.Optional(t.String()),
})

export const OpenaiSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('OpenAI'),
  options: t.Optional(
    t.Union([
      t.Object({
        task: t.Optional(t.Not(t.Unknown())),
        credentialsId: t.Optional(t.String()),
        baseUrl: t.Optional(t.String()),
        apiVersion: t.Optional(t.String()),
      }),
      CreateChatCompletionSchema,
      CreateImageSchema,
      CreateSpeechSchema,
    ]),
  ),
})

export const EmailSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Email'),
  options: t.Optional(
    t.Object({
      credentialsId: t.Optional(t.String()),
      isCustomBody: t.Optional(t.Boolean()),
      isBodyCode: t.Optional(t.Boolean()),
      recipients: t.Optional(t.Array(t.String())),
      subject: t.Optional(t.String()),
      body: t.Optional(t.String()),
      replyTo: t.Optional(t.String()),
      cc: t.Optional(t.Array(t.String())),
      bcc: t.Optional(t.Array(t.String())),
      attachmentsVariableId: t.Optional(t.String()),
    }),
  ),
})

export const LeadSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const PixelSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Pixel'),
  options: t.Optional(
    t.Union([
      t.Object({
        pixelId: t.Optional(t.String()),
        isInitSkip: t.Optional(t.Boolean()),
        params: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              key: t.Optional(t.String()),
              value: t.Optional(t.Unknown()),
            }),
          ),
        ),
        eventType: t.Optional(t.Not(t.Unknown())),
      }),
      LeadSchema,
      t.Object({
        pixelId: t.Optional(t.String()),
        isInitSkip: t.Optional(t.Boolean()),
        params: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              key: t.Optional(t.String()),
              value: t.Optional(t.Unknown()),
            }),
          ),
        ),
        eventType: t.Literal('Custom'),
        name: t.Optional(t.String()),
      }),
    ]),
  ),
})

export const GetDataFromSheetSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  sheetId: t.Optional(t.String()),
  spreadsheetId: t.Optional(t.String()),
  action: t.Literal('Get data from sheet'),
  filter: t.Optional(
    t.Object({
      comparisons: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            column: t.Optional(t.String()),
            comparisonOperator: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { default: undefined },
              ),
            ),
            value: t.Optional(t.String()),
          }),
        ),
      ),
      logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
    }),
  ),
  cellsToExtract: t.Optional(
    t.Array(
      t.Object({
        column: t.Optional(t.String()),
        id: t.String(),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
  totalRowsToExtract: t.Optional(
    t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined }),
  ),
})

export const InsertARowSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  sheetId: t.Optional(t.String()),
  spreadsheetId: t.Optional(t.String()),
  action: t.Literal('Insert a row'),
  cellsToInsert: t.Optional(
    t.Array(
      t.Object({ column: t.Optional(t.String()), value: t.Optional(t.String()), id: t.String() }),
    ),
  ),
})

export const UpdateARowSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  sheetId: t.Optional(t.String()),
  spreadsheetId: t.Optional(t.String()),
  action: t.Literal('Update a row'),
  cellsToUpsert: t.Optional(
    t.Array(
      t.Object({ column: t.Optional(t.String()), value: t.Optional(t.String()), id: t.String() }),
    ),
  ),
  filter: t.Optional(
    t.Object({
      comparisons: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            column: t.Optional(t.String()),
            comparisonOperator: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { default: undefined },
              ),
            ),
            value: t.Optional(t.String()),
          }),
        ),
      ),
      logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
    }),
  ),
})

export const GoogleSheetsSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Google Sheets'),
  options: t.Optional(
    t.Union([
      GetDataFromSheetSchema,
      InsertARowSchema,
      UpdateARowSchema,
      t.Object({
        credentialsId: t.Optional(t.String()),
        sheetId: t.Optional(t.String()),
        spreadsheetId: t.Optional(t.String()),
        action: t.Optional(t.Not(t.Unknown())),
      }),
    ]),
  ),
})

export const MakeComSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Make.com'),
  options: t.Optional(
    t.Object({
      variablesForTest: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            value: t.Optional(t.String()),
          }),
        ),
      ),
      responseVariableMapping: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            bodyPath: t.Optional(t.String()),
          }),
        ),
      ),
      isCustomBody: t.Optional(t.Boolean()),
      isExecutedOnClient: t.Optional(t.Boolean()),
      webhook: t.Optional(
        t.Object({
          queryParams: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          method: t.Optional(
            t.UnionEnum(
              ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
              { default: undefined },
            ),
          ),
          url: t.Optional(t.String()),
          body: t.Optional(t.String()),
        }),
      ),
      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
      proxyCredentialsId: t.Optional(t.String()),
    }),
  ),
})

export const PabblySchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Pabbly'),
  options: t.Optional(
    t.Object({
      variablesForTest: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            value: t.Optional(t.String()),
          }),
        ),
      ),
      responseVariableMapping: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            bodyPath: t.Optional(t.String()),
          }),
        ),
      ),
      isCustomBody: t.Optional(t.Boolean()),
      isExecutedOnClient: t.Optional(t.Boolean()),
      webhook: t.Optional(
        t.Object({
          queryParams: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          method: t.Optional(
            t.UnionEnum(
              ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
              { default: undefined },
            ),
          ),
          url: t.Optional(t.String()),
          body: t.Optional(t.String()),
        }),
      ),
      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
      proxyCredentialsId: t.Optional(t.String()),
    }),
  ),
})

export const ZapierSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('Zapier'),
  options: t.Optional(
    t.Object({
      variablesForTest: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            value: t.Optional(t.String()),
          }),
        ),
      ),
      responseVariableMapping: t.Optional(
        t.Array(
          t.Object({
            id: t.String(),
            variableId: t.Optional(t.String()),
            bodyPath: t.Optional(t.String()),
          }),
        ),
      ),
      isCustomBody: t.Optional(t.Boolean()),
      isExecutedOnClient: t.Optional(t.Boolean()),
      webhook: t.Optional(
        t.Object({
          queryParams: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                id: t.String(),
                key: t.Optional(t.String()),
                value: t.Optional(t.String()),
              }),
            ),
          ),
          method: t.Optional(
            t.UnionEnum(
              ['POST', 'GET', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'CONNECT', 'OPTIONS', 'TRACE'],
              { default: undefined },
            ),
          ),
          url: t.Optional(t.String()),
          body: t.Optional(t.String()),
        }),
      ),
      timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
      proxyCredentialsId: t.Optional(t.String()),
    }),
  ),
})

export const AskAssistantSchema = t.Object({
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Ask Assistant'),
  assistantId: t.Optional(t.String()),
  threadVariableId: t.Optional(t.String()),
  message: t.Optional(t.String()),
  functions: t.Optional(
    t.Array(t.Object({ name: t.Optional(t.String()), code: t.Optional(t.String()) })),
  ),
  additionalInstructions: t.Optional(t.String()),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(t.UnionEnum(['Message', 'Thread ID'], { default: undefined })),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
  threadId: t.Optional(t.String()),
})

export const AskModelSchema = t.Object({
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Ask Model'),
  model: t.Optional(t.String()),
  message: t.Optional(t.String()),
  instructions: t.Optional(t.String()),
  responseIdVariableId: t.Optional(t.String()),
  fileSearchVectorStoreIds: t.Optional(t.Array(t.String())),
  fileSearchMaxNumResults: t.Optional(t.Union([t.String(), t.Number()])),
  fileSearchScoreThreshold: t.Optional(t.Union([t.String(), t.Number()])),
  webSearchEnabled: t.Optional(t.Boolean()),
  codeInterpreterEnabled: t.Optional(t.Boolean()),
  functions: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        parameters: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('string'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                required: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('number'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                required: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('boolean'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                required: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('enum'),
                values: t.Optional(t.Array(t.String())),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                required: t.Optional(t.Boolean()),
              }),
            ]),
          ),
        ),
        code: t.Optional(t.String()),
      }),
    ),
  ),
  temperature: t.Optional(t.Union([t.String(), t.Number()])),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(t.UnionEnum(['Message', 'Response ID'], { default: undefined })),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const GenerateVariablesSchema = t.Object({
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Generate variables'),
  model: t.Optional(t.String()),
  prompt: t.Optional(t.String()),
  variablesToExtract: t.Optional(
    t.Array(
      t.Union([
        t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
        t.Object({
          type: t.Literal('string'),
          variableId: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isRequired: t.Optional(t.Boolean()),
        }),
        t.Object({
          type: t.Literal('number'),
          variableId: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isRequired: t.Optional(t.Boolean()),
        }),
        t.Object({
          type: t.Literal('boolean'),
          variableId: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isRequired: t.Optional(t.Boolean()),
        }),
        t.Object({
          type: t.Literal('array'),
          variableId: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isRequired: t.Optional(t.Boolean()),
        }),
        t.Object({
          type: t.Literal('enum'),
          values: t.Optional(t.Array(t.String())),
          variableId: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isRequired: t.Optional(t.Boolean()),
        }),
      ]),
    ),
  ),
})

export const CreateTranscriptionSchema = t.Object({
  baseUrl: t.Optional(t.String()),
  apiVersion: t.Optional(t.String()),
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Create transcription'),
  url: t.Optional(t.String()),
  model: t.Optional(t.String()),
  prompt: t.Optional(t.String()),
  transcriptionVariableId: t.Optional(t.String()),
})

export const BookEventSchema = t.Object({
  baseUrl: t.Optional(t.String()),
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Book event'),
  link: t.Optional(t.String()),
  layout: t.Optional(t.UnionEnum(['Month', 'Weekly', 'Columns'], { default: undefined })),
  name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  additionalNotes: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  anyPrefilledInformations: t.Optional(
    t.Array(t.Object({ questionId: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
  saveBookedDateInVariableId: t.Optional(t.String()),
})

export const CalComSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('cal-com'),
  options: t.Optional(
    t.Union([
      t.Object({
        baseUrl: t.Optional(t.String()),
        credentialsId: t.Optional(t.String()),
        action: t.Optional(t.Not(t.Unknown())),
      }),
      BookEventSchema,
    ]),
  ),
})

export const SendMessageSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Send Message'),
  botId: t.Optional(t.String()),
  threadId: t.Optional(t.String()),
  message: t.Optional(t.String()),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(t.UnionEnum(['Message', 'Thread ID'], { default: undefined })),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const ChatNodeSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('chat-node'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      SendMessageSchema,
    ]),
  ),
})

export const GenerateAQrCodeSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Generate a QR Code'),
  data: t.Optional(t.String()),
  saveUrlInVariableId: t.Optional(t.String()),
})

export const QrCodeSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('qr-code'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      GenerateAQrCodeSchema,
    ]),
  ),
})

export const CreateChatMessageSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Create Chat Message'),
  query: t.Optional(t.String()),
  conversationVariableId: t.Optional(t.String()),
  user: t.Optional(t.String()),
  inputs: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(
          t.UnionEnum(
            [
              'Answer',
              'Total Tokens',
              'Message content',
              'Total tokens',
              'Prompt tokens',
              'Completion tokens',
            ],
            { default: undefined },
          ),
        ),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const QueryKnowledgeBaseSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Query Knowledge Base'),
  datasetId: t.Optional(t.String()),
  query: t.Optional(t.String()),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(t.Literal('Retrieved chunks')),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const DifyAiSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('dify-ai'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      CreateChatMessageSchema,
      QueryKnowledgeBaseSchema,
    ]),
  ),
})

export const MistralSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('mistral'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Generate variables'),
        model: t.Optional(t.String()),
        prompt: t.Optional(t.String()),
        variablesToExtract: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('string'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('number'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('boolean'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('array'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('enum'),
                values: t.Optional(t.Array(t.String())),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export const ConvertTextToSpeechSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Convert text to speech'),
  text: t.Optional(t.String()),
  voiceId: t.Optional(t.String()),
  modelId: t.Optional(t.String()),
  saveUrlInVariableId: t.Optional(t.String()),
})

export const ElevenlabsSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('elevenlabs'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      ConvertTextToSpeechSchema,
    ]),
  ),
})

export const AnthropicSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('anthropic'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create Chat Message'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        systemMessage: t.Optional(t.String()),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        maxTokens: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(t.Literal('Message content')),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Generate variables'),
        model: t.Optional(t.String()),
        prompt: t.Optional(t.String()),
        variablesToExtract: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('string'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('number'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('boolean'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('array'),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
              t.Object({
                type: t.Literal('enum'),
                values: t.Optional(t.Array(t.String())),
                variableId: t.Optional(t.String()),
                description: t.Optional(t.String()),
                isRequired: t.Optional(t.Boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export const TogetherAiSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('together-ai'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const OpenRouterSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('open-router'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const SearchRecordsSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Search Records'),
  tableId: t.Optional(t.String()),
  viewId: t.Optional(t.String()),
  returnType: t.Optional(t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined })),
  filter: t.Optional(
    t.Object({
      comparisons: t.Array(
        t.Object({
          input: t.Optional(t.String()),
          operator: t.Optional(
            t.UnionEnum(
              [
                'Equal to',
                'Not equal',
                'Contains',
                'Greater than',
                'Less than',
                'Is set',
                'Is empty',
                'Starts with',
                'Ends with',
              ],
              { default: undefined },
            ),
          ),
          value: t.Optional(t.String()),
        }),
      ),
      joiner: t.Optional(t.UnionEnum(['AND', 'OR'], { default: undefined })),
    }),
  ),
  responseMapping: t.Optional(
    t.Array(t.Object({ fieldName: t.Optional(t.String()), variableId: t.Optional(t.String()) })),
  ),
})

export const CreateRecordSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Create Record'),
  tableId: t.Optional(t.String()),
  fields: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const UpdateExistingRecordSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Update Existing Record'),
  tableId: t.Optional(t.String()),
  viewId: t.Optional(t.String()),
  filter: t.Optional(
    t.Object({
      comparisons: t.Array(
        t.Object({
          input: t.Optional(t.String()),
          operator: t.Optional(
            t.UnionEnum(
              [
                'Equal to',
                'Not equal',
                'Contains',
                'Greater than',
                'Less than',
                'Is set',
                'Is empty',
                'Starts with',
                'Ends with',
              ],
              { default: undefined },
            ),
          ),
          value: t.Optional(t.String()),
        }),
      ),
      joiner: t.Optional(t.UnionEnum(['AND', 'OR'], { default: undefined })),
    }),
  ),
  updates: t.Optional(
    t.Array(t.Object({ fieldName: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const NocodbSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('nocodb'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      SearchRecordsSchema,
      CreateRecordSchema,
      UpdateExistingRecordSchema,
    ]),
  ),
})

export const AliasSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Alias'),
  userId: t.Optional(t.String()),
  previousId: t.Optional(t.String()),
})

export const IdentifyUserSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Identify User'),
  userId: t.Optional(t.String()),
  email: t.Optional(t.String()),
  traits: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const PageSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Page'),
  userId: t.Optional(t.String()),
  name: t.Optional(t.String()),
  category: t.Optional(t.String()),
  properties: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const TrackSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Track'),
  eventName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  properties: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const SegmentSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('segment'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      AliasSchema,
      IdentifyUserSchema,
      PageSchema,
      TrackSchema,
    ]),
  ),
})

export const GroqSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('groq'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const OpenWebWidgetSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Open Web Widget'),
  userId: t.Optional(t.String()),
  name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  webWidgetKey: t.Optional(t.String()),
})

export const ZendeskSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('zendesk'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      OpenWebWidgetSchema,
    ]),
  ),
})

export const CaptureSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Capture'),
  isAnonymous: t.Optional(t.Boolean()),
  distinctId: t.Optional(t.String()),
  event: t.Optional(t.String()),
  properties: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
  personProperties: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
  groups: t.Optional(
    t.Array(t.Object({ type: t.Optional(t.String()), key: t.Optional(t.String()) })),
  ),
})

export const IdentifyGroupSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Identify Group'),
  distinctId: t.Optional(t.String()),
  groupType: t.Optional(t.String()),
  groupKey: t.Optional(t.String()),
  properties: t.Optional(
    t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  ),
})

export const PosthogSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('posthog'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      CaptureSchema,
      IdentifyGroupSchema,
    ]),
  ),
})

export const PerplexitySchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('perplexity'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const DeepseekSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('deepseek'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Create chat completion'),
        model: t.Optional(t.String()),
        messages: t.Optional(
          t.Array(
            t.Union([
              t.Object({ role: t.Optional(t.Not(t.Unknown())) }),
              t.Object({ role: t.Literal('system'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('user'), content: t.Optional(t.String()) }),
              t.Object({ role: t.Literal('assistant'), content: t.Optional(t.String()) }),
              t.Object({
                role: t.Literal('Dialogue'),
                dialogueVariableId: t.Optional(t.String()),
                startsBy: t.Optional(t.UnionEnum(['user', 'assistant'], { default: undefined })),
              }),
            ]),
          ),
        ),
        tools: t.Optional(
          t.Array(
            t.Union([
              t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
              t.Object({
                type: t.Literal('function'),
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                parameters: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                      t.Object({
                        type: t.Literal('string'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('number'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('boolean'),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                      t.Object({
                        type: t.Literal('enum'),
                        values: t.Optional(t.Array(t.String())),
                        name: t.Optional(t.String()),
                        description: t.Optional(t.String()),
                        required: t.Optional(t.Boolean()),
                      }),
                    ]),
                  ),
                ),
                code: t.Optional(t.String()),
              }),
            ]),
          ),
        ),
        temperature: t.Optional(t.Union([t.String(), t.Number()])),
        responseMapping: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.UnionEnum(
                  ['Message content', 'Total tokens', 'Prompt tokens', 'Completion tokens'],
                  { default: undefined },
                ),
              ),
              variableId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const EmployeeIdSchema = t.Object({
  type: t.Literal('Employee ID'),
  employeeId: t.Optional(t.String()),
})

export const GetUsersSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Get Users'),
  filter: t.Optional(
    t.Union([
      t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
      t.Object({ type: t.Literal('User ID'), userId: t.Optional(t.String()) }),
      EmployeeIdSchema,
    ]),
  ),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const SendFeedEventSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Send Feed Event'),
  categoryId: t.Optional(t.String()),
  ribbonColor: t.Optional(t.String()),
  sections: t.Optional(
    t.Array(
      t.Union([
        t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
        t.Object({
          type: t.Literal('Header'),
          title: t.Optional(t.String()),
          iconUrl: t.Optional(t.String()),
        }),
        t.Object({ type: t.Literal('Text'), value: t.Optional(t.String()) }),
        t.Object({
          type: t.Literal('Labelled Text'),
          label: t.Optional(t.String()),
          value: t.Optional(t.String()),
          iconUrl: t.Optional(t.String()),
        }),
        t.Object({
          type: t.Literal('Image'),
          imageUrl: t.Optional(t.String()),
          fitImage: t.Optional(t.Boolean()),
          width: t.Optional(t.Union([t.String(), t.Number()])),
          height: t.Optional(t.Union([t.String(), t.Number()])),
        }),
        t.Object({ type: t.Literal('Image gallery'), imageUrls: t.Optional(t.Array(t.String())) }),
        t.Object({ type: t.Literal('YouTube'), link: t.Optional(t.String()) }),
        t.Object({
          type: t.Literal('Link'),
          url: t.Optional(t.String()),
          title: t.Optional(t.String()),
          description: t.Optional(t.String()),
          imageUrl: t.Optional(t.String()),
          imagePlacement: t.Optional(t.UnionEnum(['left', 'right', 'top'], { default: undefined })),
        }),
        t.Object({
          type: t.Literal('Buttons'),
          buttons: t.Optional(
            t.Array(
              t.Object({
                clientAction: t.Union([
                  t.Object({ type: t.Optional(t.Not(t.Unknown())) }),
                  t.Object({ type: t.Literal('Open Link'), url: t.Optional(t.String()) }),
                  t.Object({ type: t.Literal('Open Webview'), url: t.Optional(t.String()) }),
                ]),
                label: t.Optional(t.String()),
                iconUrl: t.Optional(t.String()),
              }),
            ),
          ),
        }),
        t.Object({ type: t.Literal('Attachment'), url: t.Optional(t.String()) }),
        t.Object({
          type: t.Literal('Event'),
          title: t.Optional(t.String()),
          description: t.Optional(t.String()),
          start: t.Optional(t.String()),
          end: t.Optional(t.String()),
          allDay: t.Optional(t.Boolean()),
        }),
        t.Object({
          type: t.Literal('Horizontal Bar Chart'),
          total: t.Optional(t.Union([t.String(), t.Number()])),
          data: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String()),
                value: t.Optional(t.Union([t.String(), t.Number()])),
                label: t.Optional(t.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  ),
  allowComments: t.Optional(t.Boolean()),
  allowReactions: t.Optional(t.Boolean()),
  userIds: t.Optional(t.Array(t.String())),
  groupIds: t.Optional(t.Array(t.String())),
  pushNotification: t.Optional(
    t.Object({ title: t.Optional(t.String()), text: t.Optional(t.String()) }),
  ),
  responseMapping: t.Optional(
    t.Array(
      t.Object({ item: t.Optional(t.Literal('Event ID')), variableId: t.Optional(t.String()) }),
    ),
  ),
})

export const SendChatMessageSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Send Chat Message'),
  userIds: t.Optional(t.String()),
  message: t.Optional(t.String()),
  unfurlLinks: t.Optional(t.Boolean()),
  responseMapping: t.Optional(
    t.Array(
      t.Object({
        item: t.Optional(t.UnionEnum(['Sent count', 'Failed user IDs'], { default: undefined })),
        variableId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const BlinkSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('blink'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      GetUsersSchema,
      SendFeedEventSchema,
      SendChatMessageSchema,
      t.Object({
        credentialsId: t.Optional(t.String()),
        action: t.Literal('Redirect'),
        url: t.Optional(t.String()),
      }),
    ]),
  ),
})

export const SendEmailSchema = t.Object({
  credentialsId: t.Optional(t.String()),
  action: t.Literal('Send email'),
  to: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  body: t.Optional(t.String()),
  attachments: t.Optional(t.String()),
  label: t.Optional(t.String()),
  from: t.Optional(t.String()),
  threadId: t.Optional(t.String()),
  replyTo: t.Optional(t.String()),
  responseMapping: t.Optional(
    t.Array(
      t.Object({ item: t.Optional(t.Literal('Thread ID')), variableId: t.Optional(t.String()) }),
    ),
  ),
})

export const GmailSchema = t.Object({
  id: t.String(),
  outgoingEdgeId: t.Optional(t.String()),
  type: t.Literal('gmail'),
  options: t.Optional(
    t.Union([
      t.Object({ credentialsId: t.Optional(t.String()), action: t.Optional(t.Not(t.Unknown())) }),
      SendEmailSchema,
    ]),
  ),
})

export const GoogleSchema = t.Object({ type: t.Literal('Google'), family: t.Optional(t.String()) })

export const V6Schema = t.Object({
  version: t.UnionEnum(['6', '6.1'], { default: undefined }),
  id: t.String(),
  name: t.String(),
  events: t.Tuple([
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      type: t.Literal('start'),
    }),
  ]),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
          t.Union([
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
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            GoogleSheetsSchema,
            MakeComSchema,
            PabblySchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
            }),
            ZapierSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('openai'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create chat completion'),
                    model: t.Optional(t.String()),
                    messages: t.Optional(
                      t.Array(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    ),
                    tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Unknown()]))),
                    temperature: t.Optional(t.Union([t.String(), t.Number()])),
                    responseMapping: t.Optional(
                      t.Array(
                        t.Object({
                          item: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                  }),
                  AskAssistantSchema,
                  AskModelSchema,
                  GenerateVariablesSchema,
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create speech'),
                    model: t.Optional(t.String()),
                    input: t.Optional(t.String()),
                    instructions: t.Optional(t.String()),
                    voice: t.Optional(
                      t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                        default: undefined,
                      }),
                    ),
                    saveUrlInVariableId: t.Optional(t.String()),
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
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  icon: t.Union([t.String(), t.Null()]),
  folderId: t.Union([t.String(), t.Null()]),
  publicId: t.Union([t.String(), t.Null()]),
  customDomain: t.Union([t.String(), t.Null()]),
  workspaceId: t.String({ minLength: 1 }),
  resultsTablePreferences: t.Union([
    t.Object({
      columnsOrder: t.Array(t.String()),
      columnsVisibility: t.Record(t.String(), t.Boolean()),
      columnsWidth: t.Record(t.String(), t.Number()),
    }),
    t.Null(),
  ]),
  isArchived: t.Boolean(),
  isClosed: t.Boolean(),
  whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
  riskLevel: t.Union([t.Number(), t.Null()]),
  spaceId: t.Union([t.String(), t.Null()]),
})

export const V61Schema = t.Object({
  version: t.UnionEnum(['6', '6.1'], { default: undefined }),
  id: t.String(),
  name: t.String(),
  events: t.Tuple([
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      type: t.Literal('start'),
    }),
  ]),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
          t.Union([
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
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            GoogleSheetsSchema,
            MakeComSchema,
            PabblySchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
            }),
            ZapierSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('openai'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create chat completion'),
                    model: t.Optional(t.String()),
                    messages: t.Optional(
                      t.Array(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    ),
                    tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Unknown()]))),
                    temperature: t.Optional(t.Union([t.String(), t.Number()])),
                    responseMapping: t.Optional(
                      t.Array(
                        t.Object({
                          item: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                  }),
                  AskAssistantSchema,
                  AskModelSchema,
                  GenerateVariablesSchema,
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create speech'),
                    model: t.Optional(t.String()),
                    input: t.Optional(t.String()),
                    instructions: t.Optional(t.String()),
                    voice: t.Optional(
                      t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                        default: undefined,
                      }),
                    ),
                    saveUrlInVariableId: t.Optional(t.String()),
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
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  icon: t.Union([t.String(), t.Null()]),
  folderId: t.Union([t.String(), t.Null()]),
  publicId: t.Union([t.String(), t.Null()]),
  customDomain: t.Union([t.String(), t.Null()]),
  workspaceId: t.String({ minLength: 1 }),
  resultsTablePreferences: t.Union([
    t.Object({
      columnsOrder: t.Array(t.String()),
      columnsVisibility: t.Record(t.String(), t.Boolean()),
      columnsWidth: t.Record(t.String(), t.Number()),
    }),
    t.Null(),
  ]),
  isArchived: t.Boolean(),
  isClosed: t.Boolean(),
  whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
  riskLevel: t.Union([t.Number(), t.Null()]),
  spaceId: t.Union([t.String(), t.Null()]),
})

export const YesterdaySchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(['Now', 'Yesterday', 'Tomorrow'], { default: undefined }),
  timeZone: t.Optional(t.String()),
})

export const TomorrowSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(['Now', 'Yesterday', 'Tomorrow'], { default: undefined }),
  timeZone: t.Optional(t.String()),
})

export const MomentOfTheDaySchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const EmptySchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const EnvironmentNameSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const UserIdSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ResultIdSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const RandomIdSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const PhoneNumberSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ContactNameSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const TranscriptSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ReferralClickIdSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ReferralSourceIdSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const DeviceTypeSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ShiftSchema = t.Object({
  variableId: t.Optional(t.String()),
  isExecutedOnClient: t.Optional(t.Boolean()),
  type: t.UnionEnum(['Pop', 'Shift'], { default: undefined }),
  saveItemInVariableId: t.Optional(t.String()),
})

export const ContactSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const CompleteregistrationSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ScheduleSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const SubmitapplicationSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ViewcontentSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const AddpaymentinfoSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const AddtocartSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const AddtowishlistSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const CustomizeproductSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const DonateSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const FindlocationSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const InitiatecheckoutSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const PurchaseSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const SearchSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const StarttrialSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const SubscribeSchema = t.Object({
  pixelId: t.Optional(t.String()),
  isInitSkip: t.Optional(t.Boolean()),
  params: t.Optional(
    t.Array(
      t.Object({ id: t.String(), key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
    ),
  ),
  eventType: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const V3Schema = t.Object({
  version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
  id: t.String(),
  name: t.String(),
  events: t.Null(),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
          t.Union([
            CodeSchema,
            RedirectSchema,
            SetVariableSchema,
            TypebotLinkSchema,
            WaitSchema,
            JumpSchema,
            ReturnSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Condition'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(
                    t.Object({
                      logicalOperator: t.Optional(
                        t.UnionEnum(['OR', 'AND'], { default: undefined }),
                      ),
                      comparisons: t.Optional(t.Array(t.Unknown())),
                    }),
                  ),
                }),
              ),
              options: t.Optional(t.Not(t.Unknown())),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('AB test'),
              items: t.Tuple([
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('a'),
                }),
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('b'),
                }),
              ]),
              options: t.Optional(
                t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
              ),
            }),
          ]),
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Google Sheets'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Get data from sheet'),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                    cellsToExtract: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    totalRowsToExtract: t.Optional(
                      t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined }),
                    ),
                  }),
                  InsertARowSchema,
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Update a row'),
                    cellsToUpsert: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                  }),
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                ]),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Make.com'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Pabbly'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Zapier'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
          ]),
        ]),
      ),
    }),
  ),
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  icon: t.Union([t.String(), t.Null()]),
  folderId: t.Union([t.String(), t.Null()]),
  publicId: t.Union([t.String(), t.Null()]),
  customDomain: t.Union([t.String(), t.Null()]),
  workspaceId: t.String({ minLength: 1 }),
  resultsTablePreferences: t.Union([
    t.Object({
      columnsOrder: t.Array(t.String()),
      columnsVisibility: t.Record(t.String(), t.Boolean()),
      columnsWidth: t.Record(t.String(), t.Number()),
    }),
    t.Null(),
  ]),
  isArchived: t.Boolean(),
  isClosed: t.Boolean(),
  whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
  riskLevel: t.Union([t.Number(), t.Null()]),
  spaceId: t.Union([t.String(), t.Null()]),
})

export const V4Schema = t.Object({
  version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
  id: t.String(),
  name: t.String(),
  events: t.Null(),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
          t.Union([
            CodeSchema,
            RedirectSchema,
            SetVariableSchema,
            TypebotLinkSchema,
            WaitSchema,
            JumpSchema,
            ReturnSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Condition'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(
                    t.Object({
                      logicalOperator: t.Optional(
                        t.UnionEnum(['OR', 'AND'], { default: undefined }),
                      ),
                      comparisons: t.Optional(t.Array(t.Unknown())),
                    }),
                  ),
                }),
              ),
              options: t.Optional(t.Not(t.Unknown())),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('AB test'),
              items: t.Tuple([
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('a'),
                }),
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('b'),
                }),
              ]),
              options: t.Optional(
                t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
              ),
            }),
          ]),
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Google Sheets'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Get data from sheet'),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                    cellsToExtract: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    totalRowsToExtract: t.Optional(
                      t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined }),
                    ),
                  }),
                  InsertARowSchema,
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Update a row'),
                    cellsToUpsert: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                  }),
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                ]),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Make.com'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Pabbly'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Zapier'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
          ]),
        ]),
      ),
    }),
  ),
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  icon: t.Union([t.String(), t.Null()]),
  folderId: t.Union([t.String(), t.Null()]),
  publicId: t.Union([t.String(), t.Null()]),
  customDomain: t.Union([t.String(), t.Null()]),
  workspaceId: t.String({ minLength: 1 }),
  resultsTablePreferences: t.Union([
    t.Object({
      columnsOrder: t.Array(t.String()),
      columnsVisibility: t.Record(t.String(), t.Boolean()),
      columnsWidth: t.Record(t.String(), t.Number()),
    }),
    t.Null(),
  ]),
  isArchived: t.Boolean(),
  isClosed: t.Boolean(),
  whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
  riskLevel: t.Union([t.Number(), t.Null()]),
  spaceId: t.Union([t.String(), t.Null()]),
})

export const V5Schema = t.Object({
  version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
  id: t.String(),
  name: t.String(),
  events: t.Null(),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
          t.Union([
            CodeSchema,
            RedirectSchema,
            SetVariableSchema,
            TypebotLinkSchema,
            WaitSchema,
            JumpSchema,
            ReturnSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Condition'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(
                    t.Object({
                      logicalOperator: t.Optional(
                        t.UnionEnum(['OR', 'AND'], { default: undefined }),
                      ),
                      comparisons: t.Optional(t.Array(t.Unknown())),
                    }),
                  ),
                }),
              ),
              options: t.Optional(t.Not(t.Unknown())),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('AB test'),
              items: t.Tuple([
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('a'),
                }),
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('b'),
                }),
              ]),
              options: t.Optional(
                t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
              ),
            }),
          ]),
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Google Sheets'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Get data from sheet'),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                    cellsToExtract: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    totalRowsToExtract: t.Optional(
                      t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined }),
                    ),
                  }),
                  InsertARowSchema,
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Update a row'),
                    cellsToUpsert: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                  }),
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                ]),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Make.com'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Pabbly'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Zapier'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
          ]),
        ]),
      ),
    }),
  ),
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  selectedThemeTemplateId: t.Union([t.String(), t.Null()]),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  icon: t.Union([t.String(), t.Null()]),
  folderId: t.Union([t.String(), t.Null()]),
  publicId: t.Union([t.String(), t.Null()]),
  customDomain: t.Union([t.String(), t.Null()]),
  workspaceId: t.String({ minLength: 1 }),
  resultsTablePreferences: t.Union([
    t.Object({
      columnsOrder: t.Array(t.String()),
      columnsVisibility: t.Record(t.String(), t.Boolean()),
      columnsWidth: t.Record(t.String(), t.Number()),
    }),
    t.Null(),
  ]),
  isArchived: t.Boolean(),
  isClosed: t.Boolean(),
  whatsAppCredentialsId: t.Union([t.String(), t.Null()]),
  riskLevel: t.Union([t.Number(), t.Null()]),
  spaceId: t.Union([t.String(), t.Null()]),
})

export const PublicTypebotV5Schema = t.Object({
  id: t.String(),
  version: t.UnionEnum(['3', '4', '5'], { default: undefined }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  lastActivityAt: t.Optional(t.Union([t.Date(), t.Null()])),
  typebotId: t.String(),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  dynamicVariableId: t.Optional(t.String()),
                  isSearchable: t.Optional(t.Boolean()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  areInitialSearchButtonsVisible: t.Optional(t.Boolean()),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('file input'),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isRequired: t.Optional(t.Boolean()),
                  isMultipleAllowed: t.Optional(t.Boolean()),
                  labels: t.Optional(
                    t.Object({
                      placeholder: t.Optional(t.String()),
                      button: t.Optional(t.String()),
                      clear: t.Optional(t.String()),
                      skip: t.Optional(t.String()),
                      success: t.Optional(
                        t.Object({
                          single: t.Optional(t.String()),
                          multiple: t.Optional(t.String()),
                        }),
                      ),
                    }),
                  ),
                  allowedFileTypes: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      types: t.Optional(t.Array(t.String())),
                    }),
                  ),
                  capture: t.Optional(t.UnionEnum(['environment', 'user'], { default: undefined })),
                  sizeLimit: t.Optional(t.Number()),
                  visibility: t.Optional(
                    t.UnionEnum(['Auto', 'Public', 'Private'], { default: undefined }),
                  ),
                }),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('picture choice input'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  pictureSrc: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                  displayCondition: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      condition: t.Optional(
                        t.Object({
                          logicalOperator: t.Optional(t.Unknown()),
                          comparisons: t.Optional(t.Unknown()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              options: t.Optional(
                t.Object({
                  variableId: t.Optional(t.String()),
                  isMultipleChoice: t.Optional(t.Boolean()),
                  isSearchable: t.Optional(t.Boolean()),
                  buttonLabel: t.Optional(t.String()),
                  searchInputPlaceholder: t.Optional(t.String()),
                  dynamicItems: t.Optional(
                    t.Object({
                      isEnabled: t.Optional(t.Boolean()),
                      titlesVariableId: t.Optional(t.String()),
                      descriptionsVariableId: t.Optional(t.String()),
                      pictureSrcsVariableId: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
            }),
          ]),
          t.Union([
            CodeSchema,
            RedirectSchema,
            SetVariableSchema,
            TypebotLinkSchema,
            WaitSchema,
            JumpSchema,
            ReturnSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Condition'),
              items: t.Array(
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  content: t.Optional(
                    t.Object({
                      logicalOperator: t.Optional(
                        t.UnionEnum(['OR', 'AND'], { default: undefined }),
                      ),
                      comparisons: t.Optional(t.Array(t.Unknown())),
                    }),
                  ),
                }),
              ),
              options: t.Optional(t.Not(t.Unknown())),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('AB test'),
              items: t.Tuple([
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('a'),
                }),
                t.Object({
                  id: t.String(),
                  blockId: t.Optional(t.String()),
                  outgoingEdgeId: t.Optional(t.String()),
                  path: t.Literal('b'),
                }),
              ]),
              options: t.Optional(
                t.Object({ aPercent: t.Optional(t.Number({ minimum: 0, maximum: 100 })) }),
              ),
            }),
          ]),
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Google Sheets'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Get data from sheet'),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                    cellsToExtract: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    totalRowsToExtract: t.Optional(
                      t.UnionEnum(['All', 'First', 'Last', 'Random'], { default: undefined }),
                    ),
                  }),
                  InsertARowSchema,
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Literal('Update a row'),
                    cellsToUpsert: t.Optional(
                      t.Array(
                        t.Object({
                          column: t.Optional(t.Unknown()),
                          value: t.Optional(t.Unknown()),
                          id: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                    referenceCell: t.Optional(
                      t.Object({
                        column: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                        id: t.String(),
                      }),
                    ),
                    filter: t.Optional(
                      t.Object({
                        comparisons: t.Optional(t.Array(t.Unknown())),
                        logicalOperator: t.Optional(
                          t.UnionEnum(['OR', 'AND'], { default: undefined }),
                        ),
                      }),
                    ),
                  }),
                  t.Object({
                    credentialsId: t.Optional(t.String()),
                    sheetId: t.Optional(t.String()),
                    spreadsheetId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                ]),
              ),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Make.com'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Pabbly'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Zapier'),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      id: t.String(),
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
              webhookId: t.Optional(t.String()),
            }),
          ]),
        ]),
      ),
    }),
  ),
  events: t.Null(),
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
})

export const PublicTypebotV6Schema = t.Object({
  id: t.String(),
  version: t.UnionEnum(['6', '6.1'], { default: undefined }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  lastActivityAt: t.Optional(t.Union([t.Date(), t.Null()])),
  typebotId: t.String(),
  groups: t.Array(
    t.Object({
      id: t.String(),
      title: t.String(),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      blocks: t.Array(
        t.Union([
          StartSchema,
          t.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
          t.Union([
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
          t.Union([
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
          t.Union([
            ChatwootSchema,
            GoogleAnalyticsSchema,
            OpenaiSchema,
            EmailSchema,
            PixelSchema,
            GoogleSheetsSchema,
            MakeComSchema,
            PabblySchema,
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('Webhook', { description: 'Legacy name for HTTP Request block' }),
              options: t.Optional(
                t.Object({
                  variablesForTest: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        value: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  responseVariableMapping: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.String(),
                        variableId: t.Optional(t.String()),
                        bodyPath: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  isCustomBody: t.Optional(t.Boolean()),
                  isExecutedOnClient: t.Optional(t.Boolean()),
                  webhook: t.Optional(
                    t.Object({
                      queryParams: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      headers: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.Unknown()),
                            key: t.Optional(t.Unknown()),
                            value: t.Optional(t.Unknown()),
                          }),
                        ),
                      ),
                      method: t.Optional(
                        t.UnionEnum(
                          [
                            'POST',
                            'GET',
                            'PUT',
                            'DELETE',
                            'PATCH',
                            'HEAD',
                            'CONNECT',
                            'OPTIONS',
                            'TRACE',
                          ],
                          { default: undefined },
                        ),
                      ),
                      url: t.Optional(t.String()),
                      body: t.Optional(t.String()),
                    }),
                  ),
                  timeout: t.Optional(t.Number({ minimum: 1, maximum: 120 })),
                  proxyCredentialsId: t.Optional(t.String()),
                }),
              ),
            }),
            ZapierSchema,
          ]),
          t.Union([
            t.Object({
              id: t.String(),
              outgoingEdgeId: t.Optional(t.String()),
              type: t.Literal('openai'),
              options: t.Optional(
                t.Union([
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Optional(t.Not(t.Unknown())),
                  }),
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create chat completion'),
                    model: t.Optional(t.String()),
                    messages: t.Optional(
                      t.Array(
                        t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
                      ),
                    ),
                    tools: t.Optional(t.Array(t.Union([t.Unknown(), t.Unknown()]))),
                    temperature: t.Optional(t.Union([t.String(), t.Number()])),
                    responseMapping: t.Optional(
                      t.Array(
                        t.Object({
                          item: t.Optional(t.Unknown()),
                          variableId: t.Optional(t.Unknown()),
                        }),
                      ),
                    ),
                  }),
                  AskAssistantSchema,
                  AskModelSchema,
                  GenerateVariablesSchema,
                  t.Object({
                    baseUrl: t.Optional(t.String()),
                    apiVersion: t.Optional(t.String()),
                    credentialsId: t.Optional(t.String()),
                    action: t.Literal('Create speech'),
                    model: t.Optional(t.String()),
                    input: t.Optional(t.String()),
                    instructions: t.Optional(t.String()),
                    voice: t.Optional(
                      t.UnionEnum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], {
                        default: undefined,
                      }),
                    ),
                    saveUrlInVariableId: t.Optional(t.String()),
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
  events: t.Tuple([
    t.Object({
      id: t.String(),
      outgoingEdgeId: t.Optional(t.String()),
      graphCoordinates: t.Object({ x: t.Number(), y: t.Number() }),
      type: t.Literal('start'),
    }),
  ]),
  edges: t.Array(
    t.Object({
      id: t.String(),
      from: t.Union([
        t.Object({
          blockId: t.String(),
          itemId: t.Optional(t.String()),
          pathId: t.Optional(t.String()),
        }),
        t.Object({ eventId: t.String() }),
      ]),
      to: t.Object({ groupId: t.String(), blockId: t.Optional(t.String()) }),
    }),
  ),
  variables: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      isSessionVariable: t.Optional(t.Boolean()),
      value: t.Optional(
        t.Union([t.Union([t.String(), t.Array(t.Union([t.String(), t.Null()]))]), t.Null()]),
      ),
    }),
  ),
  theme: t.Object({
    general: t.Optional(
      t.Object({
        font: t.Optional(
          t.Union([
            t.String(),
            t.Union([
              GoogleSchema,
              t.Object({
                type: t.Literal('Custom'),
                family: t.Optional(t.String()),
                css: t.Optional(t.String()),
                url: t.Optional(t.String({ description: 'Deprecated, use `css` instead' })),
              }),
            ]),
          ]),
        ),
        background: t.Optional(
          t.Object({
            type: t.Optional(t.UnionEnum(['Color', 'Image', 'None'], { default: undefined })),
            content: t.Optional(t.String()),
          }),
        ),
        progressBar: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            color: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            placement: t.Optional(t.UnionEnum(['Top', 'Bottom'], { default: undefined })),
            thickness: t.Optional(t.Number()),
            position: t.Optional(t.UnionEnum(['fixed', 'absolute'], { default: undefined })),
          }),
        ),
      }),
    ),
    chat: t.Optional(
      t.Object({
        container: t.Optional(
          t.Object({
            maxWidth: t.Optional(t.String()),
            maxHeight: t.Optional(t.String()),
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        hostAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        guestAvatar: t.Optional(
          t.Object({ isEnabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) }),
        ),
        hostBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        guestBubbles: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        buttons: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
          }),
        ),
        inputs: t.Optional(
          t.Object({
            backgroundColor: t.Optional(t.String()),
            color: t.Optional(t.String()),
            blur: t.Optional(t.Number()),
            opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
            shadow: t.Optional(
              t.UnionEnum(['none', 'sm', 'md', 'lg', 'xl', '2xl'], { default: undefined }),
            ),
            border: t.Optional(
              t.Object({
                thickness: t.Optional(t.Number()),
                color: t.Optional(t.String()),
                roundeness: t.Optional(
                  t.UnionEnum(['none', 'medium', 'large', 'custom'], { default: undefined }),
                ),
                customRoundeness: t.Optional(t.Number()),
                opacity: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
              }),
            ),
            placeholderColor: t.Optional(t.String()),
          }),
        ),
        roundness: t.Optional(
          t.UnionEnum(['none', 'medium', 'large'], {
            description: 'Deprecated, use `container.border.roundeness` instead',
            default: undefined,
          }),
        ),
        buttonsInput: t.Optional(
          t.Object({
            layout: t.Optional(t.UnionEnum(['wrap', 'vertical'], { default: undefined })),
          }),
        ),
      }),
    ),
    customCss: t.Optional(t.String()),
  }),
  settings: t.Object({
    general: t.Optional(
      t.Object({
        isBrandingEnabled: t.Optional(t.Boolean()),
        isTypingEmulationEnabled: t.Optional(t.Boolean()),
        isInputPrefillEnabled: t.Optional(t.Boolean()),
        isHideQueryParamsEnabled: t.Optional(t.Boolean()),
        isNewResultOnRefreshEnabled: t.Optional(t.Boolean()),
        rememberUser: t.Optional(
          t.Object({
            isEnabled: t.Optional(t.Boolean()),
            storage: t.Optional(t.UnionEnum(['session', 'local'], { default: undefined })),
          }),
        ),
        systemMessages: t.Optional(
          t.Object({
            invalidMessage: t.Optional(t.String()),
            botClosed: t.Optional(t.String()),
            networkErrorTitle: t.Optional(t.String()),
            networkErrorMessage: t.Optional(t.String()),
            popupBlockedTitle: t.Optional(t.String()),
            popupBlockedDescription: t.Optional(t.String()),
            popupBlockedButtonLabel: t.Optional(t.String()),
            fileUploadError: t.Optional(t.String()),
            fileUploadSizeError: t.Optional(t.String()),
            whatsAppPictureChoiceSelectLabel: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    typingEmulation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        speed: t.Optional(t.Number()),
        maxDelay: t.Optional(t.Number()),
        delayBetweenBubbles: t.Optional(t.Number({ minimum: 0, maximum: 5 })),
        isDisabledOnFirstMessage: t.Optional(t.Boolean()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        imageUrl: t.Optional(t.String()),
        favIconUrl: t.Optional(t.String()),
        customHeadCode: t.Optional(t.String()),
        googleTagManagerId: t.Optional(t.String()),
        allowIndexing: t.Optional(t.Boolean()),
      }),
    ),
    whatsApp: t.Optional(
      t.Object({
        isEnabled: t.Optional(t.Boolean()),
        startCondition: t.Optional(
          t.Object({
            logicalOperator: t.Optional(t.UnionEnum(['OR', 'AND'], { default: undefined })),
            comparisons: t.Array(
              t.Object({
                id: t.String(),
                comparisonOperator: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                value: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        sessionExpiryTimeout: t.Optional(
          t.Number({
            minimum: 0.01,
            maximum: 48,
            description: 'Expiration delay in hours after latest interaction',
          }),
        ),
        errorAndMarketingStatusWebhookForwardUrl: t.Optional(t.String({ format: 'uri' })),
        isWebhookForwardingEnabled: t.Optional(t.Boolean()),
        webhookForwardingEventTypes: t.Optional(
          t.Array(
            t.UnionEnum(['all', 'errorStatuses', 'marketingStatuses'], { default: undefined }),
          ),
        ),
      }),
    ),
    publicShare: t.Optional(t.Object({ isEnabled: t.Optional(t.Boolean()) })),
    security: t.Optional(t.Object({ allowedOrigins: t.Optional(t.Array(t.String())) })),
  }),
})
